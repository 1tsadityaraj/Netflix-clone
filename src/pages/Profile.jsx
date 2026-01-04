const Profile = () => {
    return (
      <div className="h-screen flex flex-col items-center justify-center">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
          className="w-24 rounded mb-4"
        />
        <h2 className="text-xl">User Profile</h2>
        <button className="mt-6 bg-netflixRed px-6 py-2 rounded">
          Logout
        </button>
      </div>
    );
  };
  
  export default Profile;
  