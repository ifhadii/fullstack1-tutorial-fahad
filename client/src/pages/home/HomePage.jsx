import { useSelector } from 'react-redux';

const HomePage = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Welcome to Home Page
        </h1>
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <p className="text-lg text-green-800 font-medium">
            ✅ You are logged in!
          </p>
          {user && (
            <div className="mt-4 space-y-2 text-sm text-green-700">
              <p>
                <strong>Username:</strong> {user.username}
                <strong>Username:</strong> {user.created_at}
              </p>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              {user.id && (
                <p>
                  <strong>User ID:</strong> {user.id}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
