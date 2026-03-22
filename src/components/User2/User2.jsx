import { use } from 'react';

const User2 = ({ usersPromise }) => {
    const users = use(usersPromise);
    const user = users[1];
    return (
        <div className="flex items-center justify-center py-20">
            <div className="card bg-base-100 shadow-xl w-96">
                <div className="card-body gap-1">
                    <h2 className="card-title text-2xl">{user.name}</h2>
                    <p className="text-sm text-gray-500">@{user.username}</p>
                    <div className="divider"></div>
                    <p>{user.email}</p>
                    <p>{user.phone}</p>
                    <p>{user.website}</p>
                    <div className="divider"></div>
                    <p>{user.address.street}, {user.address.suite}</p>
                    <p>{user.address.city}, {user.address.zipcode}</p>
                    <div className="divider"></div>
                    <p>{user.company.name}</p>
                    <p className="text-sm italic">"{user.company.catchPhrase}"</p>
                </div>
            </div>
        </div>
    );
};

export default User2;
