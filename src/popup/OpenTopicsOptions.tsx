import React from 'react'

export interface OpenTopicsOptionsProps {
    topicsCount?: number,
    setTopicsCount:(s?:number)=>void
}

/* TODO useRadio
function useRadio(value?:number, setValue:(s?:number)=>void, values:number[], checked) {
    
    function onOptionChange(e:React.FormEvent<HTMLInputElement>) {
        setTopicsCount(e.currentTarget.value ? +e.currentTarget.value:undefined)
    }
} */

export default function OpenTopicsOptions(props:OpenTopicsOptionsProps) {
    const {topicsCount, setTopicsCount} = props;

    function onOptionChange(e:React.FormEvent<HTMLInputElement>) {
        setTopicsCount(e.currentTarget.value ? +e.currentTarget.value:undefined)
    }
    return (
        <>
            <input type="radio" name="opt" onChange={onOptionChange} value={undefined} checked={topicsCount===undefined ? true:false}/><span>All</span>
            <input type="radio" name="opt" onChange={onOptionChange} value={5} checked={topicsCount===5}/><span>5</span>
            <input type="radio" name="opt" onChange={onOptionChange} value={10} checked={topicsCount===10}/><span>10</span>
            <input type="radio" name="opt" onChange={onOptionChange} value={25} checked={topicsCount===25}/><span>25</span>
        </>
    )
}