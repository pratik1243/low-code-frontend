"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { setLoader } from "../redux/slices/loaderSlice";
import { setAuthDetails } from "../redux/slices/authSlice";
import { Button, Col, Row } from "react-bootstrap";
import InputField from "./commonComponents/InputField";
import loginBg from "../public/login-bg-img.png";
import { MdLockOutline } from "react-icons/md";
import { FiMail } from "react-icons/fi";
import { toast } from "react-toastify";
import { commonPostApiFunction } from "../services/commonApiFunc";
import { snackProps } from "../utils/customizeOptions";
import { formAction, LoginSchema } from "../utils/authFormSchemas";

const Login = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [loginDetails, setLoginDetails] = useState(LoginSchema.fields.values);
  const [errors, setErrors] = useState(LoginSchema.fields);

  const loginUser = async (data) => {
    try {
      dispatch(setLoader(true));
      const requestData = {
        key: "cgdretl",
        payload: data,
      };
      const response = await commonPostApiFunction(requestData);
      dispatch(setLoader(false));
      if (response.status == 200) {
        if (response?.data?.message == "Something Went Wrong!") {
          toast.error(response?.data?.message, snackProps);
        } else {
          router.push("/page-list");
          dispatch(
            setAuthDetails({
              token: response?.data?.responseData?.token,
              request_user_id: response?.data?.responseData?.request_user_id,
              user_name: response?.data?.responseData?.user_name,
            })
          );
          toast.success(response?.data?.message, snackProps);
        }
      } else {
        dispatch(setLoader(false));
        toast.error(response?.data?.message, snackProps);
      }
    } catch (error) {
      dispatch(setLoader(false));
      toast.error("Something Went Wrong!", snackProps);
    }
  };

  return (
    <div className="login-sec">
      <Row className="g-0">
        <Col lg={6} md={6} className="d-none d-md-block">
          <div className="logo-sec">
            <div className="logo-sec-content">
              <div className="logo-sec-badge">Wy Webb Studio</div>
              <h2 className="logo-sec-title">
                Build &amp; ship responsive pages visually
              </h2>
              <p className="logo-sec-desc">
                Design landing pages, forms, and email templates with real-time
                responsive breakpoints and instant publishing.
              </p>
              <div className="logo-sec-img-card">
                <Image
                  src={loginBg}
                  height={360}
                  width={360}
                  quality={90}
                  alt="low-code-img"
                />
              </div>
            </div>
          </div>
        </Col>
        <Col lg={6} md={6}>
          <div className="left-panel">
            <div className="inner-left-sec">
              <div className="auth-brand-pill">Wy Webb</div>
              <h3>Welcome back</h3>
              <p className="auth-subtitle">
                Sign in to your workspace to manage pages and templates.
              </p>
              <InputField
                label={"Email Id"}
                name={"email"}
                placeholder={"Enter email"}
                required
                startIcon={<FiMail size={18} />}
                value={loginDetails?.email}
                setValue={setLoginDetails}
                errorProps={{ errors, setErrors }}
                validationSchema={LoginSchema.fields}
              />
              <InputField
                label={"Password"}
                name={"password"}
                placeholder={"Enter password"}
                required
                passwordBtn
                startIcon={<MdLockOutline size={20} />}
                value={loginDetails?.password}
                setValue={setLoginDetails}
                errorProps={{ errors, setErrors }}
                validationSchema={LoginSchema.fields}
              />
              <div className="text-sec text-center">
                <Button
                  variant="primary"
                  onClick={() => {
                    formAction(
                      loginDetails,
                      setErrors,
                      LoginSchema.fields.errors,
                      (values) => {
                        loginUser(values);
                      }
                    );
                  }}
                >
                  Continue
                </Button>
                <p className="mb-0">
                  Haven&apos;t created an account yet?{" "}
                  <Link href={"/register"}>Create an account</Link>
                </p>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Login;
