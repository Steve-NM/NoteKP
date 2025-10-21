export default function AddNote(props) {
    return (
        <div className="add-note">
            <form onSubmit={props.setNote}>
                <input placeholder="Title" name="title" />
                <input placeholder="Take a note..." name="note"/>

                <button type="submit">Add</button>
            </form>   
        </div>
    )
}