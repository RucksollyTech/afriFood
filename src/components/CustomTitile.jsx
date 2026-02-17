import React from 'react'

const CustomTitile = ({title,body}) => {
    return (
        <div className='px-5'>
            <div className='text-center uppercase text-colors-400 text-[28px] font-bold'>
                {title}
            </div>
            <div className='text-center text-lg text-colors-400'>
                {body}
            </div>
        </div>
    )
}

export default CustomTitile