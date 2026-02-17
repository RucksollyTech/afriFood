import React from 'react'

const CustomForm = ({title,placeholder,type,isTextArea=false,pad=true}) => {
    return (
        <div className={pad ? 'pt-3' : ""}>
            {!isTextArea ? (
                <>
                    <div className="font-semibold text-colors-400">
                        {title}
                    </div>
                    <div className="pt-1">
                        <input 
                            className="border px-2 py-1.5 border-[#EACDBE] rounded-xl w-full" 
                            type={type}
                            placeholder={placeholder} 
                        />
                    </div>
                </>
            ):(
                <>
                    <div className="font-semibold text-colors-400">
                        {title}
                    </div>
                    <div className="pt-1">
                        <textarea className="border resize-none px-2 py-1 border-[#EACDBE] rounded-xl w-full" 
                            placeholder={placeholder} 
                        ></textarea>
                    </div>
                </>
            )}
        </div>
    )
}

export default CustomForm