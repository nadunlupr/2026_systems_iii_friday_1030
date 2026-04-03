function GroupCard({isSelected, onCardClick, name, id}){
    return(
        <div className={isSelected && "group-card-selected"}
        onClick={() => onCardClick(id)}>
            <h1>Group Name: {name}</h1>
            <p>Description: Not that best</p>
        </div>
    )
}

export default GroupCard;