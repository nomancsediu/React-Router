import { useLoaderData, useParams, useNavigate } from 'react-router';

const UserDetail = () => {
    const user = useLoaderData();
    const { id } = useParams();
    const navigate = useNavigate();
    return (
        <div className="flex items-center justify-center py-20">
            <div className="card bg-base-100 shadow-xl w-96">
                <div className="card-body gap-1">
                    <p className="text-sm text-gray-400">User ID: {id}</p>
                    <h2 className="card-title text-2xl">{user.name}</h2>
                    <p className="text-sm text-gray-500">@{user.username}</p>
                    <div className="divider"></div>
                    <p>📧 {user.email}</p>
                    <p>📞 {user.phone}</p>
                    <p>🌐 {user.website}</p>
                    <div className="divider"></div>
                    <p>📍 {user.address.street}, {user.address.suite}</p>
                    <p>{user.address.city}, {user.address.zipcode}</p>
                    <div className="divider"></div>
                    <p>🏢 {user.company.name}</p>
                    <p className="text-sm italic">"{user.company.catchPhrase}"</p>
                    <div className="card-actions justify-between mt-2">
                        <button onClick={() => navigate(-1)} className="btn btn-outline btn-sm">← Back</button>
                        <button onClick={() => navigate('/user')} className="btn btn-primary btn-sm">All Users</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDetail;
