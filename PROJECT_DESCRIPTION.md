# Project Comprehensive Description


This is a full-stack Slack clone built with Next.js (frontend) and NestJS (backend), using PostgreSQL via TypeORM, Socket.IO for real-time communication, and JWT for authentication.

Architecture: Two communication channels run in parallel — REST HTTP (via Axios) for CRUD operations and WebSocket (Socket.IO) for all real-time messaging.

Key flows documented in detail:

Registration/Login — POST /api/auth or /api/users/login → bcrypt password hashing → JWT issuance → localStorage storage → AuthProvider hydration

Socket connection — SocketProvider polls localStorage for the JWT, creates a socket.io instance with auth: { token }, the gateway verifies the JWT on handleConnection, stores senderId on the socket object, and joins the user's personal room

Sending a message — socket.emit('MESSAGE_CREATE') → gateway verifies sender from JWT (never from payload) → MessagesService.createMessage() → INSERT → getChannelMessages() → broadcastToChannel('MESSAGE_SEND', fullList) + broadcastToChannel('SEND_MESSAGE', singleMessage) → frontend updates state and unread counts

File uploads — POST /api/messages/upload (Multer/diskStorage) → returns file paths → paths included in MESSAGE_CREATE socket payload → gateway saves FileEntity records

Threads — parent_id field on messages; MESSAGE_THREAD_GET loads replies; MESSAGE_THREAD_PREVIEW tracks reply count and participants

Mentions — regex parsing of @everyone, @channel, @username → Mention records saved → MENTION_NOTIFY sent to personal user rooms → desktop notifications fired

User status — emitted on connect/focus/blur/visibility change → UPDATE users SET status=? → USER_STATUS_CHANGED broadcast to all clients → UserStatusProvider updates the status map

The PROJECT_DESCRIPTION.md file covers every entity, every controller endpoint, every service method, every socket event, every provider, and every data transformation step in the entire codebase.





## Overview

This is a full-stack Slack clone — a real-time team messaging application.

- Frontend: Next.js 14 (App Router), TypeScript, Tailwind CSS, Socket.IO client, Axios, React Hook Form, Zod
- Backend: NestJS, TypeScript, TypeORM, PostgreSQL, Socket.IO (WebSocket gateway), JWT, bcryptjs, Multer

The application supports workspaces, public/private channels, direct messages, threaded replies, emoji reactions, file uploads, @mentions, user status tracking, and activity feeds.

---

## Architecture Overview

```
Browser (Next.js)
  ├── HTTP REST (Axios → /api/*)          → NestJS Controllers → Services → TypeORM → PostgreSQL
  └── WebSocket (Socket.IO)              → NestJS MessagesGateway → Services → TypeORM → PostgreSQL
                                                                              ↓
                                                              Broadcast back to all room clients
```

---

## Database Schema (TypeORM Entities)

### users
| Column | Type | Notes |
|---|---|---|
| id | PK int | auto-increment |
| name | varchar(100) | full name |
| email | varchar(255) | unique, indexed |
| password | varchar(255) | bcrypt hash |
| avatar | text nullable | path like `/image/avatar/xxx.png` |
| display_name | varchar(255) nullable | shown in UI |
| status | varchar(32) | online/away/busy/offline, default 'online' |
| title | varchar(255) nullable | job title |
| name_pronunciation | varchar(255) nullable | |
| timezone | varchar(100) nullable | |
| is_admin | boolean | first registered user becomes admin |
| createdAt | timestamp | auto |
| updatedAt | timestamp | auto |

Relations: ManyToMany → channels, workspaces; OneToMany → sentMessages, emoticons, files

### workspaces
| Column | Type | Notes |
|---|---|---|
| id | PK int | |
| name | varchar(100) | |
| avatar | text nullable | |
| creator_id | int | FK → users |
| created_at | timestamp | |
| updated_at | timestamp | |

Relations: ManyToOne → creator (User); ManyToMany → members (User) via `workspace-users` join table

### workspace_invites
| Column | Type | Notes |
|---|---|---|
| id | PK int | |
| workspace_id | int | FK → workspaces (CASCADE) |
| email | varchar(255) | invited email |
| created_at | timestamp | |

### channels
| Column | Type | Notes |
|---|---|---|
| id | PK int | |
| name | varchar(80) | |
| isPrivate | boolean | default false |
| isDM | boolean | default false |
| creator_id | FK → users | |
| workspace_id | int | plain int, no FK constraint |
| created_at | timestamp | |
| updated_at | timestamp | |

Relations: ManyToOne → creator; ManyToMany → members (User) via `channel-users` join table; OneToMany → messages

### messages
| Column | Type | Notes |
|---|---|---|
| id | PK int | |
| sender_id | int | FK → users |
| channel_id | int | FK → channels (CASCADE) |
| parent_id | int nullable | FK → messages (for thread replies) |
| content | text | |
| created_at | timestamp | |
| updated_at | timestamp | |

Relations: ManyToOne → sender, channel; OneToMany → emoticons, files

### emoticons
| Column | Type | Notes |
|---|---|---|
| id | PK int | |
| code | int | emoji code number |
| message_id | int | FK → messages (CASCADE) |
| creator_id | int | FK → users |
| created_at | timestamp | |
| updated_at | timestamp | |

### files
| Column | Type | Notes |
|---|---|---|
| id | PK int | |
| path | text | server path like `/image/files/file-xxx.png` |
| original_name | text nullable | |
| mimetype | text nullable | |
| message_id | int | FK → messages (CASCADE) |
| creator_id | int | FK → users |
| created_at | timestamp | |
| updated_at | timestamp | |

### mentions
| Column | Type | Notes |
|---|---|---|
| id | PK int | |
| message_id | int | FK → messages (CASCADE) |
| mentioned_user_id | int nullable | null for @channel/@everyone |
| type | varchar(16) | 'user' / 'channel' / 'everyone' |
| is_read | boolean | default false |
| created_at | timestamp | |

---

## Backend Bootstrap (main.ts)

`bootstrap()` is the NestJS entry point:

1. `NestFactory.create<NestExpressApplication>(AppModule)` — creates the app with Express adapter
2. `app.useStaticAssets(join(process.cwd(), 'public'), { prefix: '/' })` — serves uploaded files (avatars, message files) at `/image/*` directly from the filesystem
3. `app.enableCors({ origin: true, credentials: true })` — allows all origins with credentials (cookies/auth headers)
4. `app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))` — strips unknown fields, rejects extra fields, auto-transforms types (e.g. string → number via `@Type(() => Number)`)
5. `app.setGlobalPrefix('api')` — all REST routes are prefixed `/api/`
6. `app.listen(PORT, '0.0.0.0')` — listens on port 5000 (or `process.env.PORT`)

---

## AppModule (app.module.ts)

Registers all modules and configures global middleware:

- `TypeOrmModule.forRoot(...)` — connects to PostgreSQL with `synchronize: true` (auto-creates/updates tables from entities)
- `JwtModule.register({ secret: ... })` — global JWT service
- Imports: `UsersModule`, `AuthModule`, `ChannelsModule`, `MessagesModule`, `WorkspacesModule`
- `JwtAuthMiddleware` is applied to ALL routes via `consumer.apply(JwtAuthMiddleware).forRoutes('*')` EXCEPT:
  - `GET /` (health check)
  - `POST /users` and `POST /api/users` (registration)
  - `POST /users/login` and `POST /api/users/login` (login)
  - `POST /auth` and `POST /api/auth` (registration via auth controller)
  - `POST /auth/login` and `POST /api/auth/login`
  - `GET /workspaces` (workspace lookup by email — welcome page)
  - `GET /workspaces/:id` (single workspace — welcome page)
  - `GET /workspaces/:id/channels` (channel list — post-login redirect)
  - `GET /api/messages/download/(.*)` (file download — browser navigation)

---

## JWT Middleware (jwt-auth.middleware.ts)

`JwtAuthMiddleware.use(req, res, next)`:

1. Reads `Authorization` header, strips `Bearer ` prefix to get the raw token
2. If no token → returns `401 { message: 'Unauthorized' }`
3. Calls `this.jwtService.verify(token)` — throws if expired or invalid signature
4. On success: attaches decoded payload to `(req as any).user` (contains `{ sub: userId, email }`)
5. Calls `next()` to pass to the controller
6. On verify failure → returns `401 { message: 'Unauthorized' }`

All protected controllers extract the user ID via `Number((req as any)?.user?.sub)`.

---

## Module Dependency Graph

```
AppModule
├── UsersModule       → exports UsersService
│   └── WorkspacesModule (imported for processInvitesForNewUser)
├── AuthModule        → uses UsersService
├── ChannelsModule
├── MessagesModule    → imports UsersModule (for UsersService in gateway)
└── WorkspacesModule  → exports WorkspacesService
```

---

## FLOW 1: User Registration

### Frontend Event
User fills the registration form at `/auth/register` (register/page.tsx) with name, email, password, confirm, optional avatar file.

### Frontend Processing
1. `react-hook-form` with `zodResolver` validates the form against the Zod schema:
   - `name`: min 1 char
   - `email`: valid email format
   - `password`: min 6 chars
   - `confirm`: must match password (`.refine()`)
2. On submit, `onSubmit(data)` is called:
   - Builds a `FormData` object appending name, email, password, confirm, and optionally the avatar `File`
   - Calls `api.post("/auth", formData)` — this is `axiosClient.post(baseURL + "/auth", formData)`
   - `axiosClient` is configured with `baseURL = getApiBaseUrl()` = `http://<host>:5000/api`
   - The request interceptor checks `localStorage.getItem("accessToken")` — none exists yet, so no Authorization header is added
   - Axios sends `POST http://<host>:5000/api/auth` with `Content-Type: multipart/form-data`

### Backend: AuthController.create()
Route: `POST /api/auth`

1. `@UseInterceptors(FileInterceptor('avatar', { storage: diskStorage(...) }))` — Multer intercepts the multipart body:
   - Destination: `public/image/avatar/`
   - Filename: `avatar-{timestamp}-{random}{ext}` (e.g. `avatar-1775186798022-185091.png`)
   - File filter: only `image/*` MIME types accepted; max 5MB
2. `@Body() createUserDto: CreateUserDto` — NestJS ValidationPipe transforms and validates the body fields
3. `@UploadedFile() avatar` — the saved file object (has `.filename`)
4. Calls `this.usersService.create(createUserDto, avatar)`

### Backend: UsersService.create()
1. Checks `createUserDto.password !== createUserDto.confirm` → throws `BadRequestException('Passwords do not match')`
2. `this.usersRepository.findOne({ where: { email } })` — checks for duplicate email → throws `ConflictException('Email already in use')` if found
3. `bcrypt.hash(createUserDto.password, 10)` — hashes password with 10 salt rounds
4. `avatarUrl = avatarFile?.filename ? '/image/avatar/' + filename : null`
5. `this.usersRepository.count()` — if 0 users exist, `isFirstUser = true` → `is_admin = true`
6. `this.usersRepository.create({ name, email, password: hash, avatar, is_admin })` — creates entity instance
7. `this.usersRepository.save(user)` — INSERT INTO users ... → PostgreSQL
8. `this.workspacesService.processInvitesForNewUser(user.id, user.email)` — checks `workspace_invites` table for this email and auto-joins matching workspaces + #general channels
9. `this.jwtService.sign({ sub: user.id, email: user.email }, {})` — signs JWT (expires in 7d per `UsersModule` config)
10. Returns `{ accessToken, user: toPublicUser(user) }`

`toPublicUser(user)` strips the password and returns: `{ id, name, display_name, email, avatar, status, title, name_pronunciation, timezone, is_admin, created_at, updated_at }`

### Backend Response → Frontend
Response: `{ accessToken: "eyJ...", user: { id, name, email, ... } }`

### Frontend Post-Processing
1. `localStorage.setItem("accessToken", json.accessToken)` — stores JWT
2. `localStorage.setItem("user", JSON.stringify(json.user))` — caches user object
3. `localStorage.setItem("userEmail", json.user.email)` — for workspace lookup
4. `localStorage.setItem("slack.com-!@#$%^&*()", "registered")` — route guard marker
5. `router.push("/auth")` — redirects to workspace selection page

---

## FLOW 2: User Login

### Frontend Event
User fills the login form at `/auth/login` (login/page.tsx) with email and password.

### Frontend Processing
1. Zod schema validates: email format, password min 8 chars
2. `onSubmit(data)` calls `api.post("/users/login", data)` — JSON body `{ email, password }`
3. Axios sends `POST http://<host>:5000/api/users/login`

### Backend: UsersController.login()
Route: `POST /api/users/login`

Calls `this.usersService.login(loginDto)`

### Backend: UsersService.login()
1. `this.usersRepository.findOne({ where: { email } })` — finds user by email → throws `NotFoundException` if not found
2. `bcrypt.compare(loginDto.password, user.password)` — compares plain password against stored hash → throws `UnauthorizedException('Invalid credentials')` if mismatch
3. `this.jwtService.sign({ sub: user.id, email: user.email }, {})` — issues new JWT
4. Returns `{ accessToken, user: toPublicUser(user) }`

### Frontend Post-Processing
1. Stores `accessToken` and `user` in localStorage
2. Checks `localStorage.getItem("pendingWorkspaceId")` — if set (user clicked a workspace before logging in):
   - Sets `currentWorkspaceId` in localStorage
   - Fetches `GET /api/workspaces/:id/channels` to get the first channel
   - Redirects to `chatPath(firstChannel.id, false)` (e.g. `/chat/42`)
3. Otherwise redirects to `/auth` (workspace picker)

---

## FLOW 3: Socket.IO Connection (SocketProvider)

This happens automatically when the app mounts inside the chat layout.

### SocketProvider.tsx
1. On mount: reads `localStorage.getItem("accessToken")` every 500ms via `setInterval` until a token appears; also listens to `window.storage` events for cross-tab login
2. When `token` state changes: creates a new Socket.IO instance:
   ```
   io(socketBaseUrl(), {
     transports: ["polling", "websocket"],
     withCredentials: true,
     reconnection: true,
     auth: { token }
   })
   ```
   - `socketBaseUrl()` = `NEXT_PUBLIC_SOCKET_URL` or strips `/api` from `NEXT_PUBLIC_API_URL`
   - Starts with HTTP long-polling, upgrades to WebSocket
3. On `connect` event: emits `USER_STATUS_UPDATE { status: "online" }` (throttled to once per 30s)
4. Listens to `document.visibilitychange` → emits `away` when hidden, `online` when visible
5. Listens to `window.focus` → `online`, `window.blur` → `away`
6. On cleanup (token change / unmount): disconnects the socket

### Backend: MessagesGateway.handleConnection(client)
1. Reads token from `client.handshake.auth.token` or `Authorization` header
2. `this.jwtService.verify(token)` — decodes payload, extracts `payload.sub`
3. Stores `(client as any).senderId = Number(payload.sub)` on the socket object
4. `client.emit('CONNECTED', { ok: true })` — confirms connection to client
5. `client.join(this.getUserRoom(senderId))` — joins personal room `user:{id}` for mention notifications

### Backend: MessagesGateway.handleDisconnect(client)
1. `this.getSenderId(client)` — retrieves stored senderId
2. `this.usersService.updateStatus(senderId, 'offline')` → `UPDATE users SET status='offline' WHERE id=?`
3. `this.server.emit('USER_STATUS_CHANGED', { user_id: senderId, status: 'offline' })` — broadcasts to ALL connected clients

### Frontend: UserStatusProvider
Listens to `USER_STATUS_CHANGED` socket event and updates `statuses: Record<number, UserStatus>` state map, which components use to show online/away/offline indicators.

---

## FLOW 4: Workspace Creation (3-Step Onboarding)

### Step 1: Create Workspace
Frontend sends `POST /api/workspaces` with `{ name, avatar? }` (JSON body).

**WorkspacesController.create()**:
1. Extracts `userId` from `req.user.sub`
2. Calls `workspacesService.create(dto, userId)`

**WorkspacesService.create()**:
1. `this.usersRepo.findOne({ where: { id: creatorId } })` — loads creator
2. `this.workspacesRepo.create({ name, avatar, creator_id, creator, members: [creator] })` — creates workspace entity
3. `this.workspacesRepo.save(workspace)` — INSERT INTO workspaces
4. `this.channelsRepo.create({ name: 'general', isPrivate: false, isDM: false, creator, workspace_id: saved.id, members: [creator] })` — seeds default #general channel
5. `this.channelsRepo.save(general)` — INSERT INTO channels + INSERT INTO channel-users
6. Returns saved workspace

Response: `{ ok: true, workspace: { id, name, avatar, creator_id, members, ... } }`

### Step 2: Update Creator Profile
Frontend sends `PATCH /api/workspaces/:id/profile` with `{ displayName, avatar? }`.

**WorkspacesController.updateProfile()**:
1. Calls `workspacesService.updateCreatorProfile(id, userId, dto.displayName, dto.avatar)`

**WorkspacesService.updateCreatorProfile()**:
1. Finds workspace by id
2. Builds update object: `{ display_name }` and/or `{ avatar }`
3. `this.usersRepo.update(creatorId, update)` — UPDATE users SET display_name=?, avatar=? WHERE id=?
4. Returns workspace with relations

### Step 3: Invite Members
Frontend sends `POST /api/workspaces/:id/invite` with `{ emails: ["a@b.com", ...] }`.

**WorkspacesController.invite()**:
1. Calls `workspacesService.inviteMembers(id, dto.emails)`

**WorkspacesService.inviteMembers()**:
For each email:
1. Normalizes to lowercase
2. Checks `workspace_invites` for duplicate → if not found: `this.invitesRepo.save({ workspace_id, email })` — INSERT INTO workspace_invites
3. `this.usersRepo.findOne({ where: { email } })` — if user already registered:
   - Checks if already a member
   - If not: `workspace.members.push(user)` then saves workspace
   - Also adds to #general channel if not already a member
4. Returns updated workspace

---

## FLOW 5: Channel Loading (ChannelProvider)

When `currentWorkspaceId` is set and user is authenticated:

**ChannelProvider.fetchChannels()**:
1. `api.get('/channel?workspace_id=${currentWorkspaceId}')` → `GET /api/channel?workspace_id=X`
2. Axios adds `Authorization: Bearer {token}` header via request interceptor
3. Response: `{ ok: true, channels: [...] }`
4. `normalizeChannels(rawList, selfId)` — maps each channel:
   - For DM channels: `dmTitle()` finds the other member (not self) and uses their `display_name || name`
   - For regular channels: uses `channel.name`
   - Sets `displayName` field
5. `setChannels(nextChannels)` — updates React state
6. Auto-selects first channel if none currently selected

**ChannelProvider.fetchPeers()**:
1. `api.get('/workspaces/${currentWorkspaceId}/members')` → `GET /api/workspaces/:id/members`
2. Backend filters out the requesting user (`m.id !== requesterId`)
3. Returns list of other workspace members for DM creation

**Backend: ChannelsController.findAll()**:
1. Extracts `userId` from JWT
2. Calls `channelsService.findChannelsForUser(userId, workspaceId)`

**Backend: ChannelsService.findChannelsForUser()**:
1. `this.channelsRepository.find({ where: { workspace_id: wsId }, relations: { members: true, creator: true } })` — loads all channels in workspace
2. Filters by visibility:
   - DM channels: user must be in `members`
   - Private channels: user must be in `members` OR be the creator
   - Public channels: always visible
3. Returns filtered array

Response mapped by controller: `{ ok: true, channels: [{ id, name, is_private, isDM, workspace_id, members: [{ id, name, email, display_name, avatar, status }], ... }] }`

---

## FLOW 6: Sending a Message (Core Real-Time Flow)

This is the most important flow in the application.

### Frontend Event
User types in `MessageInput` component and presses Enter or clicks Send.

### Frontend: MessageProvider.createMessage()
```typescript
createMessage({ content, parent_id = null, channel_id })
```
1. Checks `socket` is connected and `senderId` is available
2. Resolves `channelId = channel_id ?? currentChannel`
3. Builds payload: `{ content, sender_id: senderId, channel_id: channelId, parent_id }`
4. `socket.emit('MESSAGE_CREATE', payload)` — sends over WebSocket

### Backend: MessagesGateway — @SubscribeMessage('MESSAGE_CREATE')
`messageCreate(client, payload)`:

1. `this.getSenderId(client)` — reads `(client as any).senderId` set during `handleConnection`
   - If null (unauthenticated): `client.emit('ERROR', { event: 'MESSAGE_CREATE', message: 'Unauthorized...' })` and returns
2. `this.messagesService.createMessage({ sender_id: senderId, channel_id: payload.channel_id, parent_id: payload.parent_id ?? null, content: payload.content ?? '' })`
   - Note: `sender_id` is ALWAYS taken from the verified JWT, never from the client payload — prevents spoofing

**MessagesService.createMessage()**:
1. `this.messageRepository.create({ sender_id, channel_id, parent_id, content })` — creates entity
2. `this.messageRepository.save(message)` — INSERT INTO messages ... → PostgreSQL
3. Returns saved message (with auto-generated `id`, `created_at`, `updated_at`)

Back in gateway:

3. If `payload.files` array is non-empty: for each file, calls `this.messagesService.createFile({ path, message_id: created.id, creator_id: senderId, original_name, mimetype })`
   - `this.fileRepository.create(...)` + `this.fileRepository.save(...)` — INSERT INTO files

4. `client.emit('MESSAGE_CREATED', created)` — confirms creation to the sender only

5. `this.messagesService.getChannelMessages(payload.channel_id)`:
   - `this.messageRepository.find({ where: { channel_id, parent_id: IsNull() }, relations: { sender: true, emoticons: { creator: true }, files: true }, order: { created_at: 'ASC' } })`
   - Loads all top-level messages (no parent) with full relations
   - Maps each via `mapMessageForClient(m)` → strips sensitive fields, formats emoticons and files
   - Returns array of client-safe message objects

6. `this.broadcastToChannel(payload.channel_id, 'MESSAGE_SEND', messages)`:
   - `this.server.to('channel:{channelId}').emit('MESSAGE_SEND', messages)` — sends full message list to ALL clients in the channel room

7. `fullMessage = messages.find(m => m.id === created.id) ?? created`
   `this.broadcastToChannel(payload.channel_id, 'SEND_MESSAGE', fullMessage)`:
   - Broadcasts the single new message to the channel room — used by other clients to increment unread counts

8. If `created.parent_id` is set (thread reply):
   - `this.broadcastThreadPreview(payload.channel_id, created.parent_id)`:
     - `this.messagesService.getThreadPreview(parentId)` — counts replies, finds participants, gets latest reply timestamp
     - `this.broadcastToChannel(channelId, 'MESSAGE_THREAD_PREVIEW', preview)` — updates thread preview badge

9. `this.messagesService.processMentions(created.id, payload.channel_id, payload.content)`:
   - Checks for `@everyone` → finds all workspace members via #general channel → saves Mention records for each
   - Checks for `@channel` → finds all channel members → saves Mention records
   - Checks for `@username` patterns → matches against channel member names (display_name or name, case-insensitive, spaces stripped) → saves Mention records
   - Returns array of `{ type, userIds }`
10. For each mentioned user (excluding sender):
    - `this.server.to('user:{uid}').emit('MENTION_NOTIFY', { type, message_id, channel_id, sender_id, sender_name, channel_name })`
    - Sends to the mentioned user's personal room

### Frontend: Receiving Messages

**handleMessageSend** (listens to `MESSAGE_SEND`):
- If payload is an array and all items have `parent_id === activeThreadParent.id` → updates `threadMessagesByParent[parentId]`
- Otherwise: `setMessagesByChannel(prev => ({ ...prev, [channelId]: payload }))` — replaces the channel's message list
- For each top-level message: emits `MESSAGE_THREAD_PREVIEW_GET` to get thread preview data

**handleBroadcastMessage** (listens to `SEND_MESSAGE`):
- Calls `upsertIncomingMessage(message)`:
  - If message already exists in state: replaces it (update case)
  - If new: appends to channel's message array
  - If `currentChannel !== message.channel_id` AND message is not from self: increments `unreadByChannel[channelId]`

**handleMessageCreated** (listens to `MESSAGE_CREATED` — sender only):
- Calls `requestMessages(payload.channel_id)` → emits `MESSAGE_GET` to refresh
- If thread reply: calls `requestThreadMessages(parent_id, channel_id)`

**handleThreadPreview** (listens to `MESSAGE_THREAD_PREVIEW`):
- `setThreadPreviewsByParent(prev => ({ ...prev, [preview.parent_id]: preview }))` — updates thread preview badge data

**MENTION_NOTIFY handler**:
- `setMentionCount(c => c + 1)` — increments mention badge
- `fireDesktopNotification(title, body)` — triggers browser `Notification` API if permission granted

### UI Rendering
- `messagesByChannel[currentChannel]` is passed to the message list component
- Each `ChannelMessage` renders: sender avatar, display_name, timestamp, content (with `renderMentions()` for @mention highlighting), emoticon reactions, file attachments
- `unreadByChannel` drives unread badges on channel list items
- `mentionCount` drives the mention badge in the sidebar

---

## FLOW 7: Sending a Message with Files

### Frontend: MessageProvider.createMessageWithFiles()
```typescript
createMessageWithFiles({ content, files, parent_id, channel_id })
```
1. Builds `FormData`, appends each `File` object under key `"files"`
2. Reads `localStorage.getItem("accessToken")` for the Bearer token
3. `fetch(getApiBaseUrl() + '/messages/upload', { method: 'POST', headers: { Authorization: 'Bearer ...' }, body: formData })`
   - Uses native `fetch` (not Axios) because FormData with multiple files is simpler this way

### Backend: MessagesController.uploadFiles()
Route: `POST /api/messages/upload`

1. `@UseInterceptors(FilesInterceptor('files', 20, { storage: diskStorage(...) }))` — Multer handles up to 20 files
   - Destination: `public/image/files/`
   - Filename: `file-{timestamp}-{random}{ext}`
2. Returns array: `[{ originalName, path: '/image/files/file-xxx.png', mimetype, size }]`

### Frontend Post-Upload
4. `uploadedFiles = await res.json()` — array of `{ path, originalName, mimetype }`
5. Builds socket payload: `{ content, sender_id, channel_id, parent_id, files: uploadedFiles }`
6. `socket.emit('MESSAGE_CREATE', payload)` — same flow as regular message, but gateway also saves FileEntity records

### File Download
`GET /api/messages/download/:filename` (public route, no auth):
1. Sanitizes filename: `filename.replace(/[^a-zA-Z0-9._-]/g, '')` — prevents path traversal
2. Resolves path: `join(process.cwd(), 'public', 'image', 'files', safe)`
3. `existsSync(filePath)` — throws `NotFoundException` if missing
4. `res.download(filePath, safe)` — streams file with `Content-Disposition: attachment`

---

## FLOW 8: Editing a Message

### Frontend: MessageProvider.editMessage()
```typescript
editMessage({ id, content, channel_id })
```
`socket.emit('MESSAGE_UPDATE', { id, content, channel_id: channel_id ?? currentChannel })`

### Backend: MessagesGateway — @SubscribeMessage('MESSAGE_UPDATE')
`messageUpdate(client, payload)`:
1. Verifies `senderId` (auth check)
2. `this.messagesService.updateMessage({ id: payload.id, content: payload.content })`

**MessagesService.updateMessage()**:
1. `this.messageRepository.findOne({ where: { id } })` — throws `NotFoundException` if not found
2. `message.content = payload.content`
3. `this.messageRepository.save(message)` — UPDATE messages SET content=?, updated_at=NOW() WHERE id=?
4. Returns updated message

Back in gateway:
3. `this.broadcastToChannel(payload.channel_id, 'MESSAGE_UPDATED', updated)` — notifies all clients
4. Refreshes full message list: `getChannelMessages` → `broadcastToChannel('MESSAGE_SEND', messages)`
5. If updated message has `parent_id`: also refreshes thread messages

### Frontend: handleMessageUpdated
Calls `requestMessages(payload.channel_id)` → emits `MESSAGE_GET` → triggers `MESSAGE_SEND` → updates state

---

## FLOW 9: Deleting a Message

### Frontend: MessageProvider.deleteMessage()
`socket.emit('MESSAGE_DELETE', { id, channel_id })`

### Backend: MessagesGateway — @SubscribeMessage('MESSAGE_DELETE')
`messageDelete(client, payload)`:
1. Auth check
2. `this.messagesService.findMessageById(payload.id)` — fetches before delete to know `parent_id`
3. `this.messagesService.deleteMessage({ id: payload.id })`

**MessagesService.deleteMessage()**:
1. `this.messageRepository.findOne({ where: { id } })` — throws `NotFoundException` if not found
2. `this.messageRepository.remove(message)` — DELETE FROM messages WHERE id=? (CASCADE deletes emoticons, files, mentions)
3. Returns `{ deleted: true, id, channel_id: message.channel_id }`

Back in gateway:
4. `this.broadcastToChannel(channelId, 'MESSAGE_DELETED', result)`
5. Refreshes message list → `MESSAGE_SEND`
6. If deleted message was a thread reply: refreshes thread + broadcasts updated thread preview

### Frontend: handleMessageDeleted
- Removes message from `messagesByChannel[channelId]` by filtering out `m.id !== payload.id`
- Also removes from all `threadMessagesByParent` entries

---

## FLOW 10: Emoji Reactions (Emoticon Toggle)

### Frontend: MessageProvider.toggleEmoticon()
```typescript
toggleEmoticon({ message_id, code, channel_id })
```
`socket.emit('EMOTICON_TOGGLE', { message_id, code, creator_id: senderId, channel_id })`

### Backend: MessagesGateway — @SubscribeMessage('EMOTICON_TOGGLE')
`emoticonToggle(client, payload)`:
1. Auth check — overrides `creator_id` with verified `senderId`
2. `this.messagesService.toggleEmoticon({ code, message_id, creator_id: senderId })`

**MessagesService.toggleEmoticon()**:
1. `this.emoticonRepository.findOne({ where: { message_id, code, creator_id } })` — checks if this user already reacted with this emoji
2. If exists: `this.emoticonRepository.remove(existing)` — DELETE (toggle off) → returns `{ action: 'removed', id, message_id }`
3. If not exists: `this.createEmoticon(payload)` → `this.emoticonRepository.create(...)` + `save(...)` — INSERT → returns `{ action: 'added', id, message_id }`

Back in gateway:
3. `this.messagesService.getChannelForMessage(payload.message_id)` — finds `channel_id` from message
4. `client.emit('EMOTICON_TOGGLED', { ...result, channel_id })` — confirms to sender
5. Refreshes full message list → `broadcastToChannel('MESSAGE_SEND', messages)` — all clients see updated reactions

### Frontend: handleEmoticonToggled
Calls `requestMessages(payload.channel_id)` → triggers `MESSAGE_SEND` → updates state → UI re-renders with updated emoticon counts

---

## FLOW 11: Thread Messages

### Opening a Thread
**Frontend: MessageProvider.openThread(message)**:
1. `setActiveThreadParent(message)` — stores the parent message
2. `requestThreadMessages(message.id, message.channel_id)` → `socket.emit('MESSAGE_THREAD_GET', { parent_id, channel_id })`
3. `signalPanelThread()` → `PanelProvider.openThread()` → `setActivePanel('thread')` — opens the thread panel in the UI

### Backend: MessagesGateway — @SubscribeMessage('MESSAGE_THREAD_GET')
`messageThreadGet(client, payload)`:
1. `client.join(this.getChannelRoom(payload.channel_id))` — ensures client is in the channel room
2. `this.messagesService.getThreadMessages(payload.parent_id)`

**MessagesService.getThreadMessages()**:
1. `this.messageRepository.find({ where: { parent_id: parentId }, relations: { sender: true, emoticons: { creator: true }, files: true }, order: { created_at: 'ASC' } })`
2. Maps via `mapMessageForClient(m)` — same format as channel messages
3. Returns array of thread reply messages

Back in gateway:
3. `this.broadcastToChannel(payload.channel_id, 'MESSAGE_SEND', messages)` — sends thread messages to channel room

### Frontend: handleMessageSend
Detects thread payload: `resolvedMessages.every(item => item.parent_id === activeThreadParent.id)` → `setThreadMessagesByParent(prev => ({ ...prev, [parentId]: resolvedMessages }))`

### Thread Preview
**Frontend: requestThreadPreview(parentId, channelId)**:
`socket.emit('MESSAGE_THREAD_PREVIEW_GET', { parent_id, channel_id })`

**Backend: MessagesGateway — @SubscribeMessage('MESSAGE_THREAD_PREVIEW_GET')**:
`messageThreadPreviewGet(client, payload)`:
1. `this.messagesService.getThreadPreview(payload.parent_id)`

**MessagesService.getThreadPreview()**:
1. Finds all replies: `this.messageRepository.find({ where: { parent_id: parentId }, relations: { sender: true } })`
2. Counts replies: `replyCount = replies.length`
3. Finds distinct participants (unique sender_ids in order of first appearance): `{ id, avatar, name }`
4. Gets latest reply: `replies[replies.length - 1]`
5. Returns `{ parent_id, reply_count, participants, latest_reply_at }`

Back in gateway: `client.emit('MESSAGE_THREAD_PREVIEW', preview)` — sends only to requesting client

**Frontend: handleThreadPreview**:
`setThreadPreviewsByParent(prev => ({ ...prev, [preview.parent_id]: preview }))` — updates thread preview badge below messages

---

## FLOW 12: Creating a Channel

### Frontend Event
User opens `CreateChannelModal`, fills name, privacy setting, optional members.

**Frontend**: `api.post('/channel', { name, isPrivate, workspace_id, members? })` → `POST /api/channel`

### Backend: ChannelsController.create()
1. Extracts `userId` from JWT
2. Calls `channelsService.createChannel(dto, userId)`

### Backend: ChannelsService.createChannel()
1. Normalizes name: `dto.name.trim()`
2. `this.usersRepository.findOneBy({ id: creatorId })` — verifies creator exists
3. `this.channelsRepository.findOne({ where: { name, workspace_id } })` — checks name uniqueness within workspace → throws `ConflictException({ error: 'name_taken' })` if taken
4. Validates name format via DTO: `@Matches(/^[a-z0-9_-]+$/)` — only lowercase, numbers, hyphens, underscores; max 80 chars
5. For public channels: `members = [creator]`
   For private channels: deduplicates `[...dto.members, creatorId]` → loads User entities via `findBy({ id: In(memberIds) })`
6. `this.channelsRepository.create({ name, isPrivate, creator, workspace_id, members })` + `save()` — INSERT INTO channels + INSERT INTO channel-users
7. Returns saved channel with relations

Response: `{ ok: true, channel: { id, name, is_private, isDM, workspace_id, creator_id, members: [ids], created_at } }`

**Frontend**: calls `refreshChannels()` → re-fetches channel list → UI updates sidebar

---

## FLOW 13: Direct Messages

### Frontend Event
User clicks on a peer in the DM section.

**Frontend**: `api.post('/channel/dm', { peer_user_id, workspace_id })` → `POST /api/channel/dm`

### Backend: ChannelsController.createDm()
Calls `channelsService.createOrGetDirectMessage(userId, dto.peer_user_id, dto.workspace_id)`

### Backend: ChannelsService.createOrGetDirectMessage()
1. Validates both user IDs are finite numbers
2. Validates `uid !== peer` (can't DM yourself)
3. Loads both User entities
4. Searches for existing DM: `this.channelsRepository.find({ where: { workspace_id: wsId, isDM: true }, relations: { members: true } })` → finds channel where `members.length === 2` and both users are members
5. If found: returns existing channel (idempotent)
6. If not found: creates new channel with name `dm-{lo}-{hi}` (sorted user IDs), `isPrivate: true`, `isDM: true`, `members: [self, peerUser]`

Response includes full member objects (id, name, email, display_name, avatar, status) so frontend can display the DM title.

---

## FLOW 14: User Status Updates

### Frontend → Backend
`SocketProvider` emits `USER_STATUS_UPDATE { status }` when:
- Socket connects → `"online"`
- `document.visibilitychange` → `"online"` or `"away"`
- `window.focus` → `"online"`
- `window.blur` → `"away"`
- Throttled: same status not re-emitted within 30 seconds

### Backend: MessagesGateway — @SubscribeMessage('USER_STATUS_UPDATE')
`userStatusUpdate(client, payload)`:
1. `this.getSenderId(client)` — auth check
2. `this.usersService.updateStatus(senderId, payload.status)` → `UPDATE users SET status=? WHERE id=?`
3. `this.server.emit('USER_STATUS_CHANGED', { user_id: senderId, status })` — broadcasts to ALL connected clients (global, not room-scoped)

### Frontend: UserStatusProvider
`socket.on('USER_STATUS_CHANGED', handler)` → `setStatuses(prev => ({ ...prev, [data.user_id]: data.status }))` → components using `useUserStatus()` re-render with updated status indicators

---

## FLOW 15: Activity Feeds (HTTP REST)

These are read-only feeds fetched via REST (not WebSocket).

### Activity Feed
`GET /api/messages/activity?workspace_id=X`

**MessagesController.getActivity()**:
1. Extracts userId from JWT
2. Calls `messagesService.getActivityFeed(userId, workspaceId)`

**MessagesService.getActivityFeed()**:
1. `getVisibleChannels(userId, workspaceId)` — loads all channels in workspace, filters by visibility (same logic as channel list)
2. QueryBuilder: finds the most recent top-level message per channel using a subquery `MAX(id) GROUP BY channel_id`
3. Joins with sender relation
4. Returns: `[{ id, channel_id, channel_name, is_dm, sender_id, sender_name, sender_avatar, content, created_at, emoticon_count }]`

### Threads Feed
`GET /api/messages/threads?workspace_id=X`

**MessagesService.getThreadedMessages()**:
1. Gets visible channels
2. Finds all distinct `parent_id` values from messages with `parent_id IS NOT NULL`
3. Loads parent messages that are in visible channels
4. For each parent: gets latest reply (subquery `MAX(id) GROUP BY parent_id`) and reply count (`COUNT GROUP BY parent_id`)
5. Returns enriched list with `reply_count` and `latest_reply` details

### Sent Feed
`GET /api/messages/sent?workspace_id=X`

**MessagesService.getSentMessages()**:
1. Gets visible channels
2. `this.messageRepository.find({ where: { sender_id: userId, channel_id: In(channelIds), parent_id: IsNull() } })`
3. Returns all top-level messages sent by the current user

---

## FLOW 16: Profile Update

### Frontend
`PATCH /api/users/:id` with `FormData` containing optional fields: `display_name`, `avatar` (file), `status`, `title`, `name_pronunciation`, `timezone`

### Backend: UsersController.update()
1. `@UseInterceptors(FileInterceptor('avatar', { storage: diskStorage(...) }))` — saves avatar to `public/image/avatar/`
2. Calls `usersService.update(id, updateUserDto, avatarFile)`

### Backend: UsersService.update()
1. Spreads `updateUserDto` into `updatePayload`
2. If `password` present: `bcrypt.hash(password, 10)` — re-hashes
3. Deletes `confirm` field from payload
4. If `avatarFile.filename`: sets `updatePayload.avatar = '/image/avatar/' + filename`
5. `this.usersRepository.update(Number(id), updatePayload)` — UPDATE users SET ... WHERE id=?
6. Re-fetches and returns `toPublicUser(user)`

`UpdateUserDto` extends `PartialType(CreateUserDto)` — all fields optional. Validated fields: `display_name`, `avatar`, `status`, `title`, `name_pronunciation`, `timezone`.

---

## FLOW 17: AuthProvider Hydration

On every page load inside the app:

1. `useEffect` on mount: reads `localStorage.getItem("accessToken")`
2. If token exists: immediately calls `hydrateFromAccessToken()` — parses `localStorage.user` → `setUser(parsed)` for instant render
3. Then fetches fresh data: `GET /api/users/:id` with Bearer token → updates user state with latest `display_name`, `avatar`, `status`
4. `setLoading(false)` — unblocks child components that check `loading`
5. On pathname change: if `user` is null, tries `hydrateFromAccessToken()` again (covers same-tab login redirect)

`login(token)` function:
1. `localStorage.setItem("accessToken", token)`
2. `fetchUser(token)` → `GET /api/` with Bearer token → sets user state

`logout()` function:
1. Removes `token`, `accessToken`, `user` from localStorage
2. `setUser(null)`

`setSessionUser(partial)` function:
1. Merges partial into current user state
2. Persists updated user to `localStorage.user`
3. Used for in-session updates (e.g. status change from menu) without a full re-fetch

---

## FLOW 18: Axios Interceptors (api.ts)

Every HTTP request through `axiosClient`:

**Request interceptor**:
1. Checks `typeof window !== 'undefined'` (SSR guard)
2. `localStorage.getItem("accessToken")` → if present: sets `config.headers.Authorization = 'Bearer {token}'`
3. Returns modified config

**Response interceptor**:
1. On success: passes through `response`
2. On error: checks `error.response?.status === 401`
   - If 401: removes `accessToken` and `user` from localStorage, redirects `window.location.href = '/auth/login'`
   - Otherwise: re-throws error for caller to handle

`api` object wraps `axiosClient` with typed helpers:
- `api.get<T>(url, config?)` → `axiosClient.get<T>` → returns `res.data`
- `api.post<T>(url, data?, config?)` → returns `res.data`
- `api.patch<T>(url, data?, config?)` → returns `res.data`
- `api.delete<T>(url, config?)` → returns `res.data`

---

## FLOW 19: Workspace Invite Check

`GET /api/workspaces/:id/invites/check?email=foo@bar.com`

**WorkspacesController.checkInvite()**:
1. Calls `workspacesService.isEmailInvited(id, email)`

**WorkspacesService.isEmailInvited()**:
1. Normalizes email to lowercase
2. `this.invitesRepo.findOne({ where: { workspace_id, email } })` → returns `!!existing` (boolean)

Response: `{ ok: true, isDuplicate: true/false }` — used by the invite form to prevent duplicate invitations

---

## Frontend Provider Hierarchy

The chat layout wraps children in this provider order:

```
AuthProvider          (user session, JWT)
  └── SocketProvider  (Socket.IO connection, token-aware)
        └── ChannelProvider  (channel list, current channel, peers)
              └── MessageProvider  (messages, threads, emoticons, unread)
                    └── PanelProvider  (right panel: profile/thread)
                          └── UserStatusProvider  (online/away/offline map)
```

Each provider exposes its state via React Context. Components access them via custom hooks:
- `useAuth()` → `AuthContext`
- `useSocket()` → `SocketContext`
- `useChannel()` → `ChannelContext`
- `useMessage()` → `MessageContext`
- `usePanel()` → `PanelContext`
- `useUserStatus()` → `UserStatusContext`

---

## Route Guard (chat/layout.tsx)

`useRouteGuard()` hook runs on mount:
1. Checks `localStorage.getItem("slack.com-!@#$%^&*()")` — if missing: `router.replace("/auth/register")` (never registered)
2. Checks `localStorage.getItem("accessToken")` — if missing: `router.replace("/auth")` (registered but not logged in)

---

## Socket Room Architecture

The gateway uses Socket.IO rooms for targeted broadcasting:

- `channel:{channelId}` — all clients viewing a channel join this room via `MESSAGE_GET` or `MESSAGE_THREAD_GET`
- `user:{userId}` — each authenticated client joins their personal room on connect

`broadcastToChannel(channelId, event, payload)`:
`this.server.to('channel:{channelId}').emit(event, payload)` — sends only to clients in that channel room

`this.server.emit(event, payload)` — sends to ALL connected clients (used for `USER_STATUS_CHANGED`)

`this.server.to('user:{uid}').emit(event, payload)` — sends to a specific user (used for `MENTION_NOTIFY`)

---

## Key Design Decisions

1. `sender_id` is always taken from the verified JWT on the socket, never from the client payload — prevents message spoofing
2. `synchronize: true` in TypeORM config — auto-syncs schema from entities (development convenience, not for production)
3. JWT stored in `localStorage` (not httpOnly cookies) — accessible to JavaScript for WebSocket auth header
4. Socket.IO starts with HTTP long-polling then upgrades to WebSocket — ensures compatibility behind proxies
5. `workspace_id` on Channel is a plain integer column without a FK constraint — avoids circular dependency issues
6. File downloads are public (no auth) — necessary because browser navigation can't set Authorization headers
7. `processInvitesForNewUser` runs synchronously during registration — ensures invited users are immediately added to workspaces
8. Thread messages are distinguished from channel messages by `parent_id IS NULL` filter — top-level messages have null parent_id
9. Emoticon toggle is idempotent — same user + same emoji + same message = remove if exists, add if not
10. `MESSAGE_SEND` carries the full message array (not a delta) — simpler state management at the cost of bandwidth
