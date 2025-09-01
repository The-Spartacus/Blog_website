import { useState } from "react";
import { Box, Button, styled, TextField, Typography } from "@mui/material";

const Component = styled(Box)`
  width: 400px;
  height: 300px;
  display: flex;
  padding: 20px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 5px 2px 5px 2px rgb(0 0 0 / 0.6);
  & > div,
  & > button {
    margin-top: 20px;
  }
`;

const CreateAccount = styled(Box)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 5px;
  margin-top: 10px;
`;

const Login = () => {
  const [account, toggleAccount] = useState("login");

  const toggleSignup = () => {
    account === "login" ? toggleAccount("signup") : toggleAccount("login");
  };

  return (
    <Box
      style={{
        display: "flex",
        height: "100vh",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {account === "login" ? (
        <Component>
          <TextField variant="standard" label="Username" fullWidth />
          <TextField
            variant="standard"
            label="Password"
            type="password"
            fullWidth
          />
          <Button variant="contained" fullWidth>
            Login
          </Button>

          <CreateAccount>
            <Typography variant="body2">Don't have an account?</Typography>
            <Button size="small" onClick={toggleSignup}>
              Create an account
            </Button>
          </CreateAccount>
        </Component>
      ) : (
        <Component>
          <TextField variant="standard" label="Username" fullWidth />
          <TextField variant="standard" label="Email" fullWidth />
          <TextField
            variant="standard"
            label="Password"
            type="password"
            fullWidth
          />
          <Button variant="contained" fullWidth>
            Signup
          </Button>

          <CreateAccount>
            <Typography variant="body2">Already have an account?</Typography>
            <Button size="small" onClick={toggleSignup}>
              Login
            </Button>
          </CreateAccount>
        </Component>
      )}
    </Box>
  );
};

export default Login;
