import PropTypes from 'prop-types';

type Usertype = {
    id: string;
    profileImg: string;
    testimonial: string;
    name: string;
};

function TestimonialCard({ user }: { user: Usertype }) {
    return (
        <div
            className="credits flex flex-col items-center justify-center max-w-[340px] w-[100%] max-h-[233px] border border-gray-300 rounded-lg p-6 bg-white"
            role="region"
            aria-labelledby={`testimonial-${user.id}`}
        >
            <div className="flex flex-row gap-4 mb-4 w-[100%]">
                <img
                    src={user.profileImg}
                    alt={`Profile picture of ${user.name}`}
                    className="w-[48px] h-[48px] rounded-full"
                />
                <div className="flex flex-col justify-center">
                    <a href="#" id={`testimonial-${user.id}`} >
                        {user.name}
                    </a>
                    <p aria-label="User ID">
                        {user.id}
                    </p>
                </div>
            </div>
            <div className="flex flex-col items-center justify-left w-[100%]">
                <p className="text-left" aria-label="Testimonial">
                    {user.testimonial}
                </p>
            </div>
        </div>
    );
}

TestimonialCard.propTypes = {
    user: PropTypes.shape({
        profileImg: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        id: PropTypes.string.isRequired,
        testimonial: PropTypes.string.isRequired,
    }).isRequired,
};

export default TestimonialCard;