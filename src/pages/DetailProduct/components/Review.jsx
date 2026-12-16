import React from "react";
import FormItem from "./FormItem";
import style from "../styles.module.scss";
import MyButton from "@components/Button/Button";
function Review() {
    const {
        containerReview,
        review,
        noReview,
        replyForm,
        commentReplyTitle,
        commentTotes,
        form,
        commentFormCookiesConsent,
        btn,
    } = style;
    return (
        <div className={containerReview}>
            <div className={review}>REVIEWS</div>
            <p className={noReview}>There are no reviews yet.</p>
            <div className={replyForm}>
                <div className={commentReplyTitle}>
                    BE THE FIRST TO REVIEW 10K YELLOW
                </div>
                <p className={commentTotes}>
                    Your email address will not be published. Required fields
                    are marked *
                </p>
                {/* SAo */}
                <form action='' className={form}>
                    <FormItem
                        type='star'
                        name='Your Rating'
                        isRequired={true}
                    />
                    <FormItem
                        type='textarea'
                        name='Your Review'
                        isRequired={true}
                    />
                    <FormItem type='text' name='Name' isRequired={true} />
                    <FormItem type='text' name='Email' isRequired={true} />

                    <div>
                        <input type='checkbox' id='terms' />{" "}
                        <label htmlFor='terms'>
                            Save my name, email, and website in this browser for
                            the next time I comment.
                        </label>
                    </div>
                    <MyButton content={"Submit"} className={btn} />
                </form>
            </div>
        </div>
    );
}

export default Review;
