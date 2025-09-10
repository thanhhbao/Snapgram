import Loader from "@/components/shared/Loader";
import { useGetPostById } from "@/lib/appwrite/react-query/queriesAndMutations";
import { formatDateString } from "@/lib/utils";
import { useParams, Link } from "react-router-dom";
const PostDetails = () => {
  const { id } = useParams();
  const { data: post, isPending } = useGetPostById(id || "");

  return (
    <div className="post_details-container">
      {isPending ? (
        <Loader />
      ) : (
        <div className="post_details-card">
          <img
            src={post?.imageUrl}
            alt="creator"
            className="post_details-img"
          />
          <div className="post_details-info">
            <div className="flex-between w-full"></div>
            <Link to={"/profile/${post.creator.$id"}>
              <img
                src={
                  post?.creator?.imageUrl ||
                  "/assets/icons/profile-placeholder.svg "
                }
                alt="creator"
                className="w-12 lg:h-12 rounded-full"
              />
              <div className="flex flex-col">
                <p className="base-medium lg:body-bold text-light-1">
                  {post?.creator.name}
                </p>
                <div className="flex-center gap-2 text-light-3">
                  {post?.createdAt && (
                    <p className="subtle-semibold lg:small-regular">
                      {formatDateString(post.createdAt)}
                    </p>
                  )}
                  -
                  <p className="subtle-semibold lg:small-regular">
                    {post?.location}
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostDetails;
