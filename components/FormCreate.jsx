"use client";
import { useParams, useRouter } from "next/navigation";
import React, { createContext, useEffect, useRef, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { commonPostApiFunction } from "../services/commonApiFunc";
import FieldCustomizeSection from "./FieldCustomizeSection";
import { IoMdArrowBack } from "react-icons/io";
import FieldSection from "./FieldSection";
import FormTemplate from "./FormTemplate";
import { IoSaveOutline } from "react-icons/io5";
import { setLoader } from "../redux/slices/loaderSlice";
import { useDispatch, useSelector } from "react-redux";
import { IoSettingsOutline } from "react-icons/io5";
import Select from "react-select";
import SettingBox from "./commonComponents/SettingBox";
import { setPageCreateDetails } from "../redux/slices/pageCreateSlice";
import { toast } from "react-toastify";
import { responsiveScreenSizes, snackProps } from "../utils/customizeOptions";
import { LuEye } from "react-icons/lu";
import PreviewContent from "./commonComponents/PreviewContent";

export const FormContext = createContext();

const FormCreate = () => {
  const params = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const [forms, setForms] = useState({
    lg: [],
    md: [],
    sm: [],
    xs: [],
  });
  const [data, setData] = useState();
  const [currentElement, setCurrentElement] = useState();
  const [itemDrag, setItemDrag] = useState(false);
  const [selectedFont, setSelectedFont] = useState();
  const [isResize, setIsResize] = useState(false);
  const [height, setHeight] = useState(false);
  const [fieldType, setFieldType] = useState();
  const [scrollAnimationType, setScrollAnimationType] = useState();
  const [pageBackground, setPageBackground] = useState("");
  const [containerId, setContainerId] = useState(null);
  const [containerIndex, setContainerIndex] = useState();
  const [breakPoint, setBreakPoint] = useState("lg");
  const [pagesList, setPagesList] = useState([]);
  const [templateList, setTemplateList] = useState([]);
  const [fontModal, setFontModal] = useState(false);
  const [openSettingModel, setOpenSettingModel] = useState(false);
  const [showCurrentElement, setShowCurrentElement] = useState(false);
  const [openImageModel, setOpenImageModel] = useState(false);
  const [openEmailSendBox, setOpenEmailSendBox] = useState(false);
  const [showIconBox, setShowIconBox] = useState(false);
  const [openPreview, setOpenPreview] = useState(false);
  const [previewType, setPreviewType] = useState("web");
  const [navbarProps, setNavbarProps] = useState({
    hidden: false,
    navBackgroundColor: "",
    navbarAnimation: "",
    menuTemplate: "",
    logo: {
      width: "",
      height: "",
      logoUrl: "",
    },
    menus: {
      menuList: [],
      alignment: "",
      menuColor: "",
      subMenuColor: "",
      menuDropdownColor: "",
      sideDrawerColor: "",
      hamBurgerButtonColor: "",
      closeButtonColor: "",
      sideDrawerPosition: "left",
      menuDropdownAnimation: "",
    },
  });
  const [navSettings, setNavSettings] = useState(false);
  const [menuIndex, setMenuIndex] = useState(null);
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
  const token = useSelector((user) => user.auth.authDetails.token);
  const requestUserId = useSelector(
    (user) => user.auth.authDetails.request_user_id
  );
  const pageData = useSelector((user) => user.pageCreate.pageCreateDetails);

  function dataPayload(data) {
    return {
      page_id: data?.page_id,
      page_name: data?.page_name,
      request_user_id: requestUserId,
      page_data: {
        font_family: selectedFont,
        field_type: fieldType,
        page_background: pageBackground,
        scroll_animation_type: scrollAnimationType,
        navbar_props: navbarProps,
        screenSize: {
          lg: forms.lg,
          md: forms.md,
          sm: forms.sm,
          xs: forms.xs,
        },
      },
      page_item: data?.page_item,
      page_route: data?.base_page_link
        ? `${data?.base_page_link}/${data?.page_link}`
        : data?.page_link,
    };
  }

  const savePage = async (isEdit) => {
    try {
      const requestData = {
        key: isEdit ? "khftrey" : "bvghtyy",
        payload: {
          ...(isEdit
            ? { id: data._id, datas: { ...dataPayload(data) } }
            : { ...dataPayload(pageData) }),
        },
      };
      const response = await commonPostApiFunction(requestData, token);
      if (response.status == 200) {
        if (!isEdit) {
          router.push("/page-list");
        }
        dispatch(setPageCreateDetails(null));
        toast.success(response?.data?.message, snackProps);
      } else {
        toast.error(response?.data?.message, snackProps);
      }
    } catch (error) {
      toast.error("Something Went Wrong!", snackProps);
    }
  };

  const fetchPage = async () => {
    try {
      dispatch(setLoader(true));
      const requestData = {
        key: "hfgftrj",
        payload: {
          page_id: params.id,
          request_user_id: requestUserId,
          break_point: null,
        },
      };
      const response = await commonPostApiFunction(requestData, token);
      dispatch(setLoader(false));
      if (response.status == 200) {
        const dataArray = response?.data?.responseData;
        setData(dataArray);
        setSelectedFont(dataArray?.font_family);
        setFieldType(dataArray?.field_type);
        setScrollAnimationType(dataArray?.scroll_animation_type);
        setPageBackground(dataArray?.page_background);
        setNavbarProps(dataArray?.navbar_props);
        setForms({
          ...forms,
          lg:
            dataArray?.screenSize?.lg?.length > 0
              ? dataArray?.screenSize?.lg
              : forms?.lg,
          md:
            dataArray?.screenSize?.md?.length > 0
              ? dataArray?.screenSize?.md
              : forms?.md,
          sm:
            dataArray?.screenSize?.sm?.length > 0
              ? dataArray?.screenSize?.sm
              : forms?.sm,
          xs:
            dataArray?.screenSize?.xs?.length > 0
              ? dataArray?.screenSize?.xs
              : forms?.xs,
        });
      } else {
        dispatch(setLoader(false));
      }
    } catch (error) {
      dispatch(setLoader(false));
    }
  };

  const onScreenSizeChange = (data) => {
    let sizeData = data ? data?.value : "lg";
    setBreakPoint(sizeData);
    setCurrentElement();
  };

  const fetchPagesList = async () => {
    try {
      dispatch(setLoader(true));
      const requestData = {
        key: "kgasderq",
        payload: { request_user_id: requestUserId },
      };
      const response = await commonPostApiFunction(requestData, token);
      dispatch(setLoader(false));
      if (response.status == 200) {
        let page_list = [];
        let data = response?.data?.responseData;
        for (let index = 0; index < data?.length; index++) {
          page_list.push({
            page_route: data[index]?.page_route
              ? `/web-page/${data[index]?.page_route}`
              : null,
            page_name: data[index]?.page_name,
            page_item: data[index]?.page_item,
            page_data: data[index]?.page_data?.screenSize,
            page_item_url: `/page/${data[index]?.page_id}`,
          });
        }
        setPagesList(page_list);
      } else {
        setPagesList([]);
      }
    } catch (error) {
      dispatch(setLoader(false));
      setPagesList([]);
    }
  };

  const fetchTemplateList = async () => {
    try {
      dispatch(setLoader(true));
      const requestData = {
        key: "uawriocb",
        payload: { request_user_id: requestUserId },
      };
      const response = await commonPostApiFunction(requestData, token);
      dispatch(setLoader(false));
      if (response.status == 200) {
        let template_list = [];
        let data = response?.data?.responseData;
        for (let index = 0; index < data?.length; index++) {
          template_list.push({
            template_name: data[index]?.template_name,
            htmlContent: data[index]?.template_data?.htmlStr,
          });
        }
        setTemplateList(template_list);
      } else {
        setTemplateList([]);
      }
    } catch (error) {
      dispatch(setLoader(false));
      setTemplateList([]);
    }
  };

  useEffect(() => {
    if (params.id !== "create") {
      fetchPage();
    } else {
      dispatch(setLoader(false));
    }
    fetchPagesList();
    fetchTemplateList();
  }, []);

  const isPageItem = pageData?.page_item || data?.page_item;
  const notPageItem = !pageData?.page_item || !data?.page_item;
  const publishedLink = `https://low-code-frontend-pi.vercel.app/web-page/${data?.page_route}`;

  return (
    <div className="mx-4 mt-4 element-create-sec">
      <FormContext
        value={{
          forms,
          setForms,
          itemDrag,
          height,
          setHeight,
          pagesList,
          templateList,
          setTemplateList,
          containerIndex,
          openSettingModel,
          setOpenSettingModel,
          setContainerIndex,
          setItemDrag,
          currentElement,
          containerId,
          setSelectedFont,
          setContainerId,
          setCurrentElement,
          breakPoint,
          fontModal,
          navSettings,
          setNavSettings,
          setFontModal,
          setBreakPoint,
          selectedFont,
          fieldType,
          setFieldType,
          showIconBox,
          setShowIconBox,
          setScrollAnimationType,
          setPageBackground,
          scrollAnimationType,
          pageBackground,
          showCurrentElement,
          openImageModel,
          setOpenImageModel,
          navbarProps,
          menuIndex,
          setMenuIndex,
          isSubMenuOpen,
          setIsSubMenuOpen,
          setNavbarProps,
          setShowCurrentElement,
          openEmailSendBox,
          setOpenEmailSendBox,
          isPageItem,
          isResize,
          setIsResize,
          previewType,
          openPreview,
          setPreviewType,
          setOpenPreview,
          publishedLink,
        }}
      >
        <div className="builder-topbar">
          <Row className="align-items-center g-2">
            <Col lg={4} md={4} sm={12} xs={12}>
              <div className="d-flex align-items-center gap-3 flex-wrap">
                <div className="publish-btn-sec">
                  <button
                    onClick={() => {
                      dispatch(setPageCreateDetails(null));
                      router.push("/page-list");
                    }}
                  >
                    <span>
                      <IoMdArrowBack size={17} />
                    </span>
                    Back
                  </button>
                </div>
                <h4 className="builder-page-title">
                  <span>{pageData?.page_name || data?.page_name || "Untitled Page"}</span>
                  <span className="builder-type-pill">
                    {isPageItem ? "Page Item" : "Page"}
                  </span>
                </h4>
              </div>
            </Col>

            <Col lg={6} md={5} sm={12} xs={12}>
              <div className="publish-btn-sec d-flex align-items-center justify-content-md-end gap-2">
                <Select
                  isClearable
                  isDisabled={isPageItem}
                  placeholder={"Select Screen Size"}
                  options={responsiveScreenSizes}
                  styles={{
                    control: (provided, state) => ({
                      ...provided,
                      minHeight: "38px",
                      borderRadius: "9px",
                      borderColor: state.isFocused ? "#0d9488" : "#e2e8f0",
                      boxShadow: state.isFocused
                        ? "0 0 0 3px rgba(13, 148, 136, 0.2)"
                        : "none",
                      fontSize: "12px",
                      "&:hover": {
                        borderColor: "#0d9488",
                      },
                    }),
                  }}
                  onChange={(data) => {
                    onScreenSizeChange(data);
                  }}
                />
                <button
                  className="web-settings-btn"
                  disabled={isPageItem}
                  onClick={() => {
                    if (notPageItem) {
                      setOpenSettingModel(true);
                    }
                  }}
                >
                  <span>
                    <IoSettingsOutline size={17} />
                  </span>
                  Settings
                </button>
                <button
                  className="web-settings-btn"
                  onClick={() => setOpenPreview(true)}
                  disabled={forms[breakPoint]?.length == 0 || isPageItem}
                >
                  <LuEye size={17} /> Preview
                </button>
              </div>
            </Col>

            <Col lg={2} md={3} sm={12} xs={12}>
              <div className="publish-btn-sec">
                <button
                  className="w-100 primary-studio-btn"
                  onClick={() => {
                    savePage(params.id !== "create");
                  }}
                >
                  <span>
                    <IoSaveOutline size={16} />
                  </span>
                  Publish Changes
                </button>
              </div>
            </Col>
          </Row>
        </div>

        <Row className="g-3">
          <Col lg={10} md={8} sm={12} xs={12}>
            <FormTemplate />
          </Col>
          <Col lg={2} md={4} sm={12} xs={12}>
            <FieldSection />
          </Col>
        </Row>

        <FieldCustomizeSection />
        <SettingBox />
        <PreviewContent />
      </FormContext>
    </div>
  );
};

export default FormCreate;
