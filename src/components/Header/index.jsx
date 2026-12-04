import React, { useState } from 'react';

const HeaderComponent = (props) => {
    const [alternateTitle, setAlternateTitle] = useState(false);
    return (
        <>
            <div className="ui header"/>
            <div className="ui center aligned block header" style={props.style}>
                <div
                    onMouseOver={() => setAlternateTitle(true)}
                    onMouseLeave={() => setAlternateTitle(false)}
                >
                    {props.altered !== 0 && 'Melkein '}
                    {alternateTitle
                        ? 'Dropless Zäni '
                        : 'Tipaton Tammikuu '}
                    {props.year}
                </div>
            </div>
        </>
    )
}

export default HeaderComponent
