import { createContext, useState, useContext, useEffect } from 'react';

const ReviewsContext = createContext();

export const useReviews = () => useContext(ReviewsContext);

const initialReviews = {
    1: [
        { id: 1, user: "Alex Doe", rating: 5, comment: "This product is amazing! The quality exceeded my expectations. Shipping was fast and packaging was great.", date: "2023-05-15" },
        { id: 2, user: "Sam Smith", rating: 4, comment: "Good value for money.", date: "2023-06-02" }
    ]
};

export default function ReviewsProvider({ children }) {
    const [reviews, setReviews] = useState(() => {
        const saved = localStorage.getItem('product_reviews');
        return saved ? JSON.parse(saved) : initialReviews;
    });

    useEffect(() => {
        localStorage.setItem('product_reviews', JSON.stringify(reviews));
    }, [reviews]);

    const addReview = (productId, review) => {
        const newReview = {
            id: Date.now(),
            date: new Date().toISOString().split('T')[0],
            ...review
        };

        setReviews(prev => ({
            ...prev,
            [productId]: [...(prev[productId] || []), newReview]
        }));
    };

    const getReviews = (productId) => {
        return reviews[productId] || [];
    };

    return (
        <ReviewsContext.Provider value={{ reviews, addReview, getReviews }}>
            {children}
        </ReviewsContext.Provider>
    );
}
