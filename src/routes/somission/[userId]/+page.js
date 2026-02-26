export const load = ({ params }) => {
    const slug = params.userId;
    // Use the slug to fetch data or perform client-side operations
    return {
        userId: slug
    };
};