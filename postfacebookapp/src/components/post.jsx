import { useState } from "react";
import CommentForm from "./commentform.jsx";

// Componente para mostrar comentarios y sus respuestas
function ListComments({ comments, onReply, onLikeComment }) {
    return (
        <div>
            {comments.map(comment => (
                <div key={comment.id} style={{ marginBottom: "10px", borderBottom: "1px solid #eee", paddingBottom: "8px" }}>
                    <div>
                        <span>{comment.text}</span>
                        <span style={{ marginLeft: "10px", color: "#888" }}>👍 {comment.likes || 0}</span>
                    </div>
                    <button className="btn btn-sm btn-outline-primary" onClick={() => onReply(comment.id)}>Responder</button>
                    <button className="btn btn-sm btn-outline-success" style={{ marginLeft: "5px" }} onClick={() => onLikeComment(comment.id)}>Like</button>
                    {/* Mostrar respuestas */}
                    {comment.replies && comment.replies.length > 0 && (
                        <div style={{ marginLeft: "20px", marginTop: "5px" }}>
                            {comment.replies.map(reply => (
                                <div key={reply.id} style={{ fontStyle: "italic", color: "#555" }}>
                                    {reply.text}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

let Post = () => {
    // Datos del usuario
    const user = {
        name: "Ash Ketchum",
        photo: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRAaTZkTkLqjTB9jWkZcMBgjyGHIYNyWS3dirDpZS2K7aroTNGepKxF_3d4P6sV3eKqSh74C_173XU3ShENrZ6H0levdDE9a1cA_g0i528"
    };

    let [likes, setLikes] = useState(0);
    let [btnComment, setBtnComment] = useState(false);
    let [comments, setComments] = useState([
        { id: 1, text: "Muy buen post", likes: 0, replies: [] },
        { id: 2, text: "Excelente post", likes: 0, replies: [] },
    ]);
    let [replyTo, setReplyTo] = useState(null);

    let isShowComment = () => setBtnComment(!btnComment);

    // Añadir comentario o respuesta
    let getCommentData = (commentText) => {
        if (!commentText) return;
        if (replyTo) {
            setComments(comments =>
                comments.map(comment =>
                    comment.id === replyTo
                        ? {
                            ...comment,
                            replies: [
                                ...comment.replies,
                                {
                                    id: comment.replies.length ? comment.replies[comment.replies.length - 1].id + 1 : 1,
                                    text: commentText
                                }
                            ]
                        }
                        : comment
                )
            );
            setReplyTo(null);
        } else {
            const newComment = {
                id: comments.length ? comments[comments.length - 1].id + 1 : 1,
                text: commentText,
                likes: 0,
                replies: []
            };
            setComments([...comments, newComment]);
        }
    };

    // Like a comentario
    let handleLikeComment = (id) => {
        setComments(comments =>
            comments.map(comment =>
                comment.id === id
                    ? { ...comment, likes: (comment.likes || 0) + 1 }
                    : comment
            )
        );
    };

    // Compartir post
    let handleShare = () => {
        // Puedes personalizar el mensaje o usar la API de compartir si es móvil
        alert("¡Post compartido!");
    };

    return (
        <div className="card" style={{ width: "22rem" }}>
            <div className="card-body">
                <div className="d-flex align-items-center mb-2">
                    <img
                        src={user.photo}
                        alt={user.name}
                        style={{ width: "48px", height: "48px", borderRadius: "50%", marginRight: "10px" }}
                    />
                    <span style={{ fontWeight: "bold", fontSize: "1.1rem" }}>{user.name}</span>
                </div>
                <h5 className="card-title">Pokemon Champion</h5>
                <p className="card-text">
                    Some quick example text to build on the card title and make up the bulk of the card’s content.
                </p>
                <img
                    src={"https://www.pokemon.com/static-assets/content-assets/cms2/img/watch-pokemon-tv/seasons/season25/season25_ep28_ss01.jpg"}
                    className="card-img-top"
                    alt="pokemon"
                />
            </div>
            <ul className="list-group list-group-flush">
                <li className="list-group-item d-flex justify-content-around">
                    <span>👍❤️😂 {likes}</span>
                    <span>{comments.length}💬</span>
                </li>
                <li className="list-group-item d-flex justify-content-around">
                    <button className="btn btn-secondary" onClick={() => setLikes(likes + 1)}>👍 Likes</button>
                    <button className="btn btn-secondary" onClick={isShowComment}>💬 Comment</button>
                    <button className="btn btn-secondary" onClick={handleShare}>🔗 Compartir</button>
                </li>
            </ul>
            <div className="card-footer">
                {(btnComment || replyTo) && (
                    <CommentForm
                        getCommentData={getCommentData}
                        replyTo={replyTo}
                        cancelReply={() => setReplyTo(null)}
                    />
                )}
            </div>
            <ListComments
                comments={comments}
                onReply={setReplyTo}
                onLikeComment={handleLikeComment}
            />
        </div>
    );
};

export default Post;