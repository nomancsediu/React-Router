import { useLoaderData, Link } from 'react-router';

const User = () => {
    const users = useLoaderData();
    return (
        <div className="flex flex-col items-center py-10 gap-4">
            {users.map(user => (
                <div key={user.id} className="card bg-base-100 shadow-xl w-96">
                    <div className="card-body gap-1">
                        <h2 className="card-title text-2xl">{user.name}</h2>
                        <p className="text-sm text-gray-500">@{user.username}</p>
                        <p>📧 {user.email}</p>
                        <div className="card-actions justify-end mt-2">
                            <Link to={`/user/${user.id}`} className="btn btn-primary btn-sm">View Details</Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default User;
