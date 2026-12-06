"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { setAuthDetails } from "../redux/slices/authSlice";
import { setLoader } from "../redux/slices/loaderSlice";
import { commonPostApiFunction } from "../services/commonApiFunc";
import { MdDeleteOutline } from "react-icons/md";
import { MdLogout } from "react-icons/md";
import { IoIosAdd } from "react-icons/io";
import { toast } from "react-toastify";
import { IoSearchSharp } from "react-icons/io5";
import { itemTypeOptions, snackProps } from "../utils/customizeOptions";
import Select from "react-select";
import emptyImg from "../public/empty-box.png";
import AddPageSec from "./AddPageSec";
import { TbReload } from "react-icons/tb";
import { FiFileText, FiLayers, FiLayout, FiMail } from "react-icons/fi";


const PageList = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [pagesList, setPagesList] = useState([]);
  const [show, setShow] = useState(false);
  const [formData, setFormData] = useState({
    page_name: "",
    page_link: "",
    base_page_link: "",
    page_item: false,
  });
  const [searchValue, setSearchValue] = useState("");
  const [itemType, setItemType] = useState("pages");
  const [templateList, setTemplateList] = useState([]);
  const token = useSelector((user) => user.auth.authDetails.token);
  const requestUserId = useSelector(
    (user) => user.auth.authDetails?.request_user_id
  );

  const handleShow = () => {
    setShow(true);
  };

  const fetchPagesList = async (dataType = null) => {
    try {
      dispatch(setLoader(true));
      const requestData = {
        key: itemType == "email-templates" ? "uawriocb" : "kgasderq",
        payload: {
          request_user_id: requestUserId,
          ...(dataType && {
            [dataType]: searchValue,
          }),
        },
      };
      const response = await commonPostApiFunction(requestData, token);
      dispatch(setLoader(false));

      if (response.status == 200) {
        if (itemType == "email-templates") {
          setTemplateList(response.data.responseData);
        } else {
          setPagesList(response.data.responseData);
        }
        toast.success(response?.data?.message, snackProps);
      } else {
        setTemplateList([]);
        setPagesList([]);
        toast.error(response?.data?.message, snackProps);
      }
    } catch (error) {
      dispatch(setLoader(false));
      setTemplateList([]);
      setPagesList([]);
      toast.error("Something Went Wrong!", snackProps);
    }
  };

  const deletePage = async (e, delete_id, delete_key) => {
    e.stopPropagation();
    try {
      dispatch(setLoader(true));
      const requestData = {
        key: delete_key,
        payload: { id: delete_id },
      };
      const response = await commonPostApiFunction(requestData, token);
      dispatch(setLoader(false));
      if (response.status == 200) {
        toast.success(response?.data?.message, snackProps);
        fetchPagesList();
      } else {
        toast.error(response?.data?.message, snackProps);
      }
    } catch (error) {
      dispatch(setLoader(false));
      toast.error("Something Went Wrong!", snackProps);
    }
  };

  useEffect(() => {
    fetchPagesList();
  }, [itemType]);

  return (
    <div>
      <Container fluid className="px-0">
        <div className="low-nav-bar">
          <Row className="align-items-center">
            <Col lg={5} md={5} sm={12} xs={12}>
              <div className="brand-mark">
                <span className="brand-mark-badge">
                  <FiLayers size={18} />
                </span>
                <span>Wy Webb</span>
                <span className="brand-sub-pill">Workspace</span>
              </div>
            </Col>
            <Col lg={7} md={7} sm={12} xs={12}>
              <div className="d-flex align-items-center justify-content-end flex-wrap gap-2">
                <Button
                  variant={"primary"}
                  className={"add-page-btn"}
                  onClick={() => {
                    handleShow();
                  }}
                >
                  <IoIosAdd size={20} /> Add Page
                </Button>
                <Button
                  variant={"primary"}
                  className={"add-page-btn secondary-outline"}
                  onClick={() => {
                    router.push("/template/create");
                  }}
                >
                  <IoIosAdd size={20} /> Email Template
                </Button>
                <Button
                  variant={"primary"}
                  className={"logout-btn"}
                  onClick={() => {
                    dispatch(
                      setAuthDetails({
                        token: null,
                        request_user_id: null,
                        user_name: null,
                      })
                    );
                    toast.success("Logout Succesfully!", snackProps);
                    router.push("/login");
                  }}
                >
                  <MdLogout size={16} /> Log Out
                </Button>
              </div>
            </Col>
          </Row>
        </div>
        <div className="page-list-sec">
          <div className="fixed-filter-sec">
            <div className="items-tab-sec">
              <Select
                isClearable
                placeholder={"Select item type"}
                options={itemTypeOptions}
                styles={{
                  control: (provided, state) => ({
                    ...provided,
                    height: "42px",
                    minHeight: "42px",
                    borderRadius: "10px",
                    borderColor: state.isFocused ? "#0d9488" : "#e2e8f0",
                    boxShadow: state.isFocused
                      ? "0 0 0 3px rgba(13, 148, 136, 0.2)"
                      : "none",
                    "&:hover": {
                      borderColor: "#0d9488",
                    },
                  }),
                }}
                onChange={(data) => {
                  setItemType(data?.value || "pages");
                  setSearchValue("");
                }}
              />
            </div>
            <div className="search-input-sec">
              <input
                type="text"
                value={searchValue}
                placeholder={`Search ${
                  itemType == "pages" ? "page" : "template"
                } here...`}
                onChange={(e) => {
                  setSearchValue(e.target.value);
                }}
              />
              <IoSearchSharp
                role="button"
                size={19}
                onClick={() => {
                  fetchPagesList(
                    itemType == "pages" ? "page_name" : "template_name"
                  );
                }}
              />
            </div>
            <Button
              variant={"primary"}
              className={"clear-btn justify-content-center"}
              onClick={() => {
                setSearchValue("");
                fetchPagesList();
              }}
            >
              <TbReload size={16} /> &nbsp;Clear
            </Button>
          </div>

          <div className="px-4">
            <div className="page-list-header">
              <h5>
                {itemType == "pages" ? "Pages & Page Items" : "Email Templates"}
                <span className="page-count-badge">
                  {itemType == "pages"
                    ? pagesList?.length || 0
                    : templateList?.length || 0}
                </span>
              </h5>
            </div>

            {itemType == "pages" && (
              <Row>
                {pagesList?.length == 0 && (
                  <Col lg={12}>
                    <div className="no-data-found-sec">
                      <Image
                        src={emptyImg}
                        height={140}
                        width={140}
                        alt="no-data"
                      />
                      <h5>No Pages Found!</h5>
                      <p>Click &ldquo;Add Page&rdquo; above to create your first page.</p>
                    </div>
                  </Col>
                )}

                {pagesList?.length > 0 &&
                  pagesList?.map((ele, i) => {
                    return (
                      <Col key={i} lg={4} md={6} sm={12} xs={12}>
                        <div
                          key={i}
                          className="page-section-tab d-flex align-items-center justify-content-between gap-3"
                          onClick={() => {
                            router.push(`/page/${ele?.page_id}`);
                          }}
                        >
                          <div className="d-flex align-items-center gap-3 overflow-hidden">
                            <div className="page-card-icon">
                              {ele?.page_item ? (
                                <FiFileText size={19} />
                              ) : (
                                <FiLayout size={19} />
                              )}
                            </div>
                            <div className="overflow-hidden">
                              <div className="text-truncate">{ele?.page_name}</div>
                              <div className="page-card-meta">
                                {ele?.page_item
                                  ? "Reusable Page Item"
                                  : ele?.page_route
                                  ? `/${ele?.page_route}`
                                  : "Static Page"}
                              </div>
                            </div>
                          </div>
                          <div
                            role="button"
                            className="page-card-delete-btn"
                            title="Delete"
                            onClick={(e) => deletePage(e, ele?._id, "qwesdrt")}
                          >
                            <MdDeleteOutline size={20} />
                          </div>
                        </div>
                      </Col>
                    );
                  })}
              </Row>
            )}
            {itemType == "email-templates" && (
              <Row>
                {templateList?.length == 0 && (
                  <Col lg={12}>
                    <div className="no-data-found-sec">
                      <Image
                        src={emptyImg}
                        height={130}
                        width={130}
                        alt="no-data"
                      />
                      <h5>No Templates Found!</h5>
                      <p>Click &ldquo;Email Template&rdquo; above to create a template.</p>
                    </div>
                  </Col>
                )}

                {templateList?.length > 0 &&
                  templateList?.map((ele, i) => {
                    return (
                      <Col key={i} lg={4} md={6} sm={12} xs={12}>
                        <div
                          key={i}
                          className="page-section-tab d-flex align-items-center justify-content-between gap-3"
                          onClick={() => {
                            router.push(`/template/${ele?.template_id}`);
                          }}
                        >
                          <div className="d-flex align-items-center gap-3 overflow-hidden">
                            <div className="page-card-icon">
                              <FiMail size={19} />
                            </div>
                            <div className="overflow-hidden">
                              <div className="text-truncate">{ele?.template_name}</div>
                              <div className="page-card-meta">Email Template</div>
                            </div>
                          </div>
                          <div
                            role="button"
                            className="page-card-delete-btn"
                            title="Delete"
                            onClick={(e) => deletePage(e, ele?._id, "jfeqdrov")}
                          >
                            <MdDeleteOutline size={20} />
                          </div>
                        </div>
                      </Col>
                    );
                  })}
              </Row>
            )}
          </div>
        </div>
      </Container>
      <AddPageSec
        formData={formData}
        setFormData={setFormData}
        show={show}
        setShow={setShow}
      />
    </div>
  );
};

export default PageList;
