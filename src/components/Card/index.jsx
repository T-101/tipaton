export default function Card(props) {
    const alignment = props.headerTextAlign || 'center';
    return (
        <div className="ui fluid card" style={props.style}>
            <div className="content">
                <div className={`header ${alignment} aligned`}>{props.header}</div>
                {props.altered !== 0 && props.start &&
                    <div className={`content ${alignment} aligned`} style={{fontSize: 10}}>
                        <strong>Start: </strong>{props.start}<br/>
                        <strong>End: </strong>{props.end}
                    </div>
                }
                {props.divider && <div className="ui divider"/>}
                <div className={`content ${alignment} aligned`}>{props.children}</div>
            </div>
        </div>
    );
}
