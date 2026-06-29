import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-10">
        <div className="bg-white shadow-xl rounded-xl p-8">

          <h1 className="text-4xl font-bold text-center mb-8">
            👤 My Profile
          </h1>

          {user ? (
            <>
              <div className="space-y-5">

                <div className="border-b pb-3">
                  <h2 className="text-gray-500">Username</h2>
                  <p className="text-2xl font-semibold">
                    {user.username}
                  </p>
                </div>

                <div className="border-b pb-3">
                  <h2 className="text-gray-500">Email</h2>
                  <p className="text-2xl font-semibold">
                    {user.email}
                  </p>
                </div>

                <div className="border-b pb-3">
                  <h2 className="text-gray-500">Account Status</h2>
                  <p className="text-green-600 text-xl font-semibold">
                    ✅ Active
                  </p>
                </div>

              </div>
            </>
          ) : (
            <h2 className="text-center text-red-500 text-xl">
              User Not Logged In
            </h2>
          )}
        </div>
      </div>
    </>
  );
};

export default Profile;