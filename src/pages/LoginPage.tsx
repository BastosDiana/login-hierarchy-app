import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { encode } from "../utils/encode";
import { useLogin } from "../hooks/useLogin";
import {
  PageContainer,
  Card,
  Title,
  FormGroup,
  Label,
  Input,
  Button,
  ErrorText,
  Fieldset,
  AlertMessage,
  Spinner,
} from "./LoginPage.styles";

type FormValuesType = {
  email: string;
  password: string;
};

const LoginPage = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<FormValuesType>();
  const { login, loginError, setLoginError, loading } = useLogin();

  const watchedEmail = watch("email");
  const watchedPassword = watch("password");

  // clear error when user edits inputs
  useEffect(() => {
    if (loginError) {
      setLoginError(null);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watchedEmail, watchedPassword]);

  const onSubmit = async ({ email, password }: FormValuesType) => {
    const secret = encode(email, password);
    const foundUser = await login(secret);

    if (foundUser) {
      localStorage.setItem("user", JSON.stringify(foundUser.id));
      navigate("/hierarchy");
    }
  };

  return (
    <PageContainer>
      <Card as="section" aria-labelledby="login-title">
        <Title id="login-title">Please login</Title>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Fieldset>
            <FormGroup>
              <Label htmlFor="email">email address:</Label>
              <Input
                id="email"
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email format",
                  },
                })}
              />
              {errors.email && <ErrorText>{errors.email.message}</ErrorText>}
            </FormGroup>
            <FormGroup>
              <Label htmlFor="password">password:</Label>
              <Input
                id="password"
                type="password"
                {...register("password", {
                  required: "Password is required",
                })}
              />
              {errors.password && (
                <ErrorText>{errors.password.message}</ErrorText>
              )}
            </FormGroup>
          </Fieldset>
          <Button type="submit" disabled={loading}>
            {loading ? (
              <>
                <Spinner />
              </>
            ) : (
              "Login"
            )}
          </Button>
        </form>
      </Card>
      <AlertMessage
        $variant={loginError === "server-error" ? "error" : "info"}
        $visible={!!loginError}
      >
        {loginError === "not-found" &&
          "Login failed. Please check your credentials and try again."}
        {loginError === "server-error" &&
          "Something went wrong. Please try again later."}
      </AlertMessage>
    </PageContainer>
  );
};

export default LoginPage;
