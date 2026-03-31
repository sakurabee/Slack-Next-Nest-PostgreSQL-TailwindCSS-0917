import React from 'react'
import WeeklyCheckInCard from './WeeklyCheckInCard'
import { FaBullhorn } from "react-icons/fa";
import { IconType } from 'react-icons';

type weekitem = {
    bgcolor: string,
    icon: IconType,
    title: string,
    description: string
}

const defaultweek: weekitem[] = [
    { bgcolor: "black", icon: FaBullhorn, title: "first component", description: "very good" },
    { bgcolor: "lightblue", icon: FaBullhorn, title: "second component", description: "very good" },
    { bgcolor: "blue", icon: FaBullhorn, title: "third component", description: "very good" },
]

const WeeklyCheckCard = () => {
    return (
        <div>
            {defaultweek.map((item, idx) => {
                console.log(item, idx)
                return (
                    <WeeklyCheckInCard key={idx} {...item} />)
            })}
        </div>
    )
}

export default WeeklyCheckCard
