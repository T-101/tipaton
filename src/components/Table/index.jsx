import React from 'react';
import {getRemaining} from '../../utils'

export default function TableComponent(props) {
    const tableContents = [
        {short: "sec", long: "sekuntia"},
        {short: "min", long: "minuuttia"},
        {short: "hour", long: "tuntia"},
        {short: "day", long: "päivää"},
        {short: "week", long: "viikkoa"},
    ]

    return (
        <table className="ui very basic compact celled unstackable table">
            <tbody>
                {tableContents.map((row, key) => (
                    <tr key={key}>
                        <td className="right aligned">{getRemaining(props.dateTime, row.short)}</td>
                        <td>{row.long}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}
