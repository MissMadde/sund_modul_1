import { useState, useEffect } from "react";
import axios from "axios";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [secureData, setSecureData] = useState(null);
  const [secureError, setSecureError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get("http://localhost:3000/profile", {
          withCredentials: true,
        });
        setUser(response.data);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const fetchSecureData = async () => {
    setSecureError("");
    try {
      const response = await axios.get("http://localhost:3000/secure-data", {
        withCredentials: true,
      });
      setSecureData(response.data);
    } catch (error) {
      setSecureData(null);
      setSecureError("Could not fetch secure data.");
    }
  };

  if (loading) return <p>Loading ...</p>;
  if (!user) return <p>Not logged in.</p>;
  return (
    <div>
      <h2>Hello {user.given_name || user.name}</h2>
      {user.picture && (
        <img
          src={user.picture}
          alt={user.name}
          style={{ width: 80, borderRadius: "50px" }}
        />
      )}
      <div>
        <button onClick={fetchSecureData}>Fetch secure data</button>
        {secureData && <p>{secureData.message}</p>}
        {secureError && <p>{secureError}</p>}
      </div>
    </div>
  );
};

export default Profile;
