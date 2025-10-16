import { useState } from "react";
export default function Player({initialName, symbol, isActive, onChangeName}) {
    const [playerName, setPlayerName] = useState(initialName);
    const [ isEditing, setIsEditing ] = useState(false);

    function handleChange(e) {
        setPlayerName(e.target.value)

        if(isEditing){
            onChangeName(symbol, playerName)
        }
    }

    function handleEditClick() {
        setIsEditing((editing) => !editing);
        
    }

    let editablePlayerName = <span className='player-name'>{playerName}</span>;

    let buttonCaption = "Edit";

    if (isEditing) {
        editablePlayerName = <input type="text" onChange={handleChange} required value={playerName}/>
        buttonCaption = "Save";
    }
    else {
        buttonCaption = "Edit";
    }

    return (
        <li className={isActive ? 'active' : undefined}>
            <span className='player'>
                {editablePlayerName}
                <span className='Player-symbol'>{symbol}</span>
            </span>
            <button onClick={handleEditClick}>{buttonCaption}</button>
        </li>
    )
}