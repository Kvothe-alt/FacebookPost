let ListComments = ({comments}) => {
    return (
        <ul className="list-group list-group-flush">
            {comments.map(comment => (
                <li key={comment.id} className="list-group-item">{comment.text}</li>
            ))}
        </ul>
    );
};

export default ListComments;