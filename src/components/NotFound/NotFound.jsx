import { useNavigate } from 'react-router';

const NotFound = () => {
    const navigate = useNavigate();
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-base-200 text-center px-4">
            <h1 className="text-9xl font-black text-primary">404</h1>
            <p className="text-2xl font-bold mt-4">Oops! Page Not Found</p>
            <p className="text-gray-500 mt-2 mb-8">The page you're looking for doesn't exist or has been moved.</p>
            <div className="flex gap-4">
                <button onClick={() => navigate(-1)} className="btn btn-outline">← Go Back</button>
                <button onClick={() => navigate('/')} className="btn btn-primary">Go Home</button>
            </div>
        </div>
    );
};

export default NotFound;
