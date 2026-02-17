import React from 'react'

const CustomForm = ({title,placeholder,type,isTextArea=false,pad=true, required=false}) => {
    return (
        <div className={pad ? 'pt-3' : ""}>
            {!isTextArea ? (
                <>
                    <div className="font-semibold text-colors-400">
                        {title}
                    </div>
                    <div className="pt-1">
                        <input 
                            className="border px-2 py-1.5 border-[#EACDBE] focus:border-colors-200 focus:border-2 focus:outline-none rounded-xl w-full" 
                            type={type}
                            placeholder={placeholder} 
                            required={required}
                        />
                    </div>
                </>
            ):(
                <>
                    <div className="font-semibold text-colors-400">
                        {title}
                    </div>
                    <div className="pt-1">
                        <textarea className="border focus:border-colors-200 focus:border-2 focus:outline-none resize-none px-2 py-1 border-[#EACDBE] rounded-xl w-full" 
                            placeholder={placeholder} 
                            required={required}
                        ></textarea>
                    </div>
                </>
            )}
        </div>
    )
}

export default CustomForm