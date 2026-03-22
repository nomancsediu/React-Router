import { use, Suspense } from 'react';

const mobilesPromise = fetch('https://jsonplaceholder.typicode.com/posts?_limit=5').then(res => res.json());

const MobileList = () => {
    const mobiles = use(mobilesPromise);
    return (
        <div className="flex flex-col items-center py-10 gap-4">
            {mobiles.map(mobile => (
                <div key={mobile.id} className="card bg-base-100 shadow-xl w-96">
                    <div className="card-body">
                        <h2 className="card-title">{mobile.title}</h2>
                        <p className="text-sm text-gray-500">{mobile.body}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

const Mobiles = () => {
    return (
        <Suspense fallback={
            <div className="flex items-center justify-center py-20">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        }>
            <MobileList />
        </Suspense>
    );
};

export default Mobiles;
