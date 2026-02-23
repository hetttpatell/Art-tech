import { Box } from "lucide-react";
import Button from "./UI/Button";
import { useOutletContext } from "react-router";
function Navbar() {
const { isSignedIn, userName,signOut,signIn } = useOutletContext<AuthContext>();

  const handleAuthClick = async () => {
    if(isSignedIn){
      try{
        await signOut();
      }catch(e){
        console.error("Putter sign in falied: ",e);
      }
    }

    try{
      await signIn();
    }catch(e){
      console.error(`Putter sign out error : ${e}`)
    }
  };
  return (
    <nav className="navbar">
      <div className="inner">
        <div className="left">
          <div className="brand">
            <Box className="logo" />
            <span className="name">Art-Tech</span>
          </div>
          <div className="links">
            <a href="#">Products</a>
            <a href="#">Pricing</a>
            <a href="#">Community</a>
            <a href="#">Enterprise</a>
          </div>
        </div>

        <div className="actions">
          {isSignedIn ? (
            <>
              <span className="greeting">{userName ? `Hi ${userName}` : "Signed In"}</span>
              <Button size="sm" onClick={handleAuthClick}>
                Log-out
              </Button>
            </>
          ) : (
              <>
              <Button size="sm" variant="ghost" onClick={handleAuthClick}>
                Log-in
              </Button>
                <a className="cta" href="#upload">
                  Get Started
                </a>
              </>
          )}


        </div>
      </div>
    </nav>
  );
}

export default Navbar;
