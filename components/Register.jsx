"use client";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setLoader } from "../redux/slices/loaderSlice";
import { useRouter } from "next/navigation";
import { Button, Col, Row } from "react-bootstrap";
import Link from "next/link";
import Image from "next/image";
import loginBg from "../public/login-bg-img.png";
import InputField from "./commonComponents/InputField";
import { MdLockOutline } from "react-icons/md";
import { FiMail } from "react-icons/fi";
import { FaRegUserCircle } from "react-icons/fa";
import { toast } from "react-toastify";
import { commonPostApiFunction } from "../services/commonApiFunc";
import { formAction, RegisterSchema } from "../utils/authFormSchemas";
import { generateId } from "../utils/customizePropFunctions";
import { snackProps } from "../utils/customizeOptions";

const Register = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [registerDetails, setRegisterDetails] = useState(
    RegisterSchema.fields.values
  );
  const [errors, setErrors] = useState(RegisterSchema.fields);

  const registerUser = async (data) => {
    try {
      dispatch(setLoader(true));
      const requestData = {
        key: "arqewtv",
        payload: {
          ...data,
          request_user_id: generateId(10),
        },
      };
      const response = await commonPostApiFunction(requestData);
      dispatch(setLoader(false));
      if (response.status == 200) {
        if (response?.data?.message == "User email and password already exists") {
          toast.error("User email and password already exists", snackProps);
        } else if (response?.data?.message == "Something Went Wrong!") {
          toast.error(response?.data?.message, snackProps);
        } else {
          router.push("/login");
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
      <Row className="row-sec g-0">
        <Col lg={6} md={6}>
          <div className="left-panel">
            <div className="inner-left-sec">
              <div className="auth-brand-pill">Wy Webb</div>
              <h3>Create your account</h3>
              <p className="auth-subtitle">
                Start building responsive pages and email templates in minutes.
              </p>
              <InputField
                label={"Full Name"}
                name={"full_name"}
                placeholder={"Enter full name"}
                required
                startIcon={<FaRegUserCircle size={18} />}
                value={registerDetails?.full_name}
                setValue={setRegisterDetails}
                errorProps={{ errors, setErrors }}
                validationSchema={RegisterSchema.fields}
              />

              <InputField
                label={"Email Id"}
                name={"email"}
                placeholder={"Enter email"}
                required
                value={registerDetails?.email}
                startIcon={<FiMail size={18} />}
                setValue={setRegisterDetails}
                errorProps={{ errors, setErrors }}
                validationSchema={RegisterSchema.fields}
              />

              <InputField
                label={"Password"}
                name={"password"}
                placeholder={"Enter password"}
                required
                passwordBtn
                startIcon={<MdLockOutline size={20} />}
                value={registerDetails?.password}
                setValue={setRegisterDetails}
                errorProps={{ errors, setErrors }}
                validationSchema={RegisterSchema.fields}
              />

              <div className="text-sec text-center">
                <Button
                  variant="primary"
                  onClick={() => {
                    formAction(
                      registerDetails,
                      setErrors,
                      RegisterSchema.fields.errors,
                      (values) => {
                        registerUser(values);
                      }
                    );
                  }}
                >
                  Create Account
                </Button>
                <p className="mb-0">
                  Already have an account?{" "}
                  <Link href={"/login"}>Sign in</Link>
                </p>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={6} md={6} className="d-none d-md-block">
          <div className="logo-sec">
            <div className="logo-sec-content">
              <div className="logo-sec-badge">Wy Webb Studio</div>
              <h2 className="logo-sec-title">
                Your visual workspace awaits
              </h2>
              <p className="logo-sec-desc">
                Compose reusable components, customize styles visually, and
                publish directly to the web.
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
      </Row>
    </div>
  );
};

export default Register;
