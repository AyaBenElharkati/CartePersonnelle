
import React, { useState } from "react";
import { FaThumbsUp, FaThumbsDown } from "react-icons/fa";

function Mycard2() {

    const [like, setLike] = useState(false);
    const [dislike, setDislike] = useState(false);

    const [likeCount, setLikeCount] = useState(0);
    const [dislikeCount, setDislikeCount] = useState(0);

    const handleLike = () => {
        if (!like) {
            setLike(true);
            setLikeCount(likeCount + 1);

            if (dislike) {
                setDislike(false);
                setDislikeCount(dislikeCount - 1);
            }
        } else {
            setLike(false);
            setLikeCount(likeCount - 1);
        }
    };

    const handleDislike = () => {
        if (!dislike) {
            setDislike(true);
            setDislikeCount(dislikeCount + 1);

            if (like) {
                setLike(false);
                setLikeCount(likeCount - 1);
            }
        } else {
            setDislike(false);
            setDislikeCount(dislikeCount - 1);
        }
    };

    return (
        <div className="likes">

            <button onClick={handleLike}>
                <FaThumbsUp /> {likeCount}
            </button>

            <button onClick={handleDislike}>
                <FaThumbsDown /> {dislikeCount}
            </button>

        </div>
    );
}

export default Mycard2;
