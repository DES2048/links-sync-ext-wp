import React from 'react'

export interface OpenTopicsOptionsProps {
    topicsCount?: number,
    setTopicsCount:(s?:number)=>void
}

export default function OpenTopicsOptions(props:OpenTopicsOptionsProps) {
    const {topicsCount, setTopicsCount} = props;

    function onOptionChange(e:React.FormEvent<HTMLInputElement>) {
        setTopicsCount(e.currentTarget.value ? +e.currentTarget.value:undefined)
    }
    return (
        <>
            <input type="radio" name="opt" onChange={onOptionChange} value={undefined} checked={topicsCount===undefined ? true:false}/><span>All</span>
            <input type="radio" name="opt" onChange={onOptionChange} value={10} checked={topicsCount===10}/><span>10</span>
            <input type="radio" name="opt" onChange={onOptionChange} value={25} checked={topicsCount===25}/><span>25</span>
        </>
    )
}