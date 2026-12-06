import React, { useContext } from "react";
import Select from "react-select";
import { Button, Col, Container, Offcanvas, Row } from "react-bootstrap";
import { FormContext } from "../FormCreate";
import FontFamilyBox from "./FontFamilyBox";
import NavbarCustomize from "./NavbarCustomize";
import {
  fieldVariantOptions,
  scrollAnimationOtions,
} from "../../utils/customizeOptions";
import AddImages from "./AddImages";
import { TbLayoutNavbarCollapse } from "react-icons/tb";

function SettingBox() {
  const {
    forms,
    breakPoint,
    setForms,
    openSettingModel,
    setOpenSettingModel,
    fontModal,
    setFontModal,
    selectedFont,
    fieldType,
    setFieldType,
    navSettings,
    setNavSettings,
    setScrollAnimationType,
    setPageBackground,
    scrollAnimationType,
    pageBackground,
    openImageModel,
    setOpenImageModel,
  } = useContext(FormContext);

  const fields = ["input", "select", "country"];

  const onClickSetFieldType = (value) => {
    const updatedForms = forms[breakPoint].map((el, i) => {
      const nestedContent = el?.content?.map((ele, id) => {
        if (fields.includes(ele?.type)) {
          return {
            ...ele,
            props: {
              ...ele?.props,
              ...(value === "Standard"
                ? { standard: true, floatLabel: false }
                : value === "Outlined"
                ? { floatLabel: true, standard: false }
                : {}),
            },
          };
        }
        return ele;
      });
      if (el?.type === "container") {
        return { ...el, content: nestedContent };
      } else if (fields.includes(el?.type)) {
        return {
          ...el,
          props: {
            ...el?.props,
            ...(value === "Standard"
              ? { standard: true, floatLabel: false }
              : value === "Outlined"
              ? { floatLabel: true, standard: false }
              : {}),
          },
        };
      } else {
        return el;
      }
    });

    setForms({
      ...forms,
      [breakPoint]: updatedForms,
    });
  };

  return (
    <Offcanvas
      show={openSettingModel}
      placement="end"
      className="setting-box"
      onHide={() => {
        setFontModal(false);
        setNavSettings(false);
        setOpenImageModel(false);
        setOpenSettingModel(false);
      }}
    >
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>
          {openImageModel
            ? "Add Images"
            : navSettings
            ? "Navbar Customization"
            : fontModal
            ? "Font Customization"
            : "Page Settings"}
        </Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body className="p-0">
        {openImageModel ? (
          <AddImages isNavSetting />
        ) : fontModal ? (
          <FontFamilyBox />
        ) : navSettings ? (
          <NavbarCustomize />
        ) : (
          <Container className="py-3 px-3">
            <div className="inspector-section-card">
              <span className="inspector-section-title">Appearance</span>
              <div className="mb-3">
                <Row className="align-items-center">
                  <Col lg={9} md={9}>
                    <label className="mb-2">Page Background Color</label>
                    <input
                      type="color"
                      id="color-picker2"
                      className="w-100"
                      value={pageBackground || ""}
                      onChange={(e) => {
                        setPageBackground(e.target.value);
                      }}
                    />
                  </Col>
                  <Col lg={3} md={3}>
                    <Button
                      variant={"primary"}
                      size="sm"
                      className="clear-background-btn"
                      onClick={() => {
                        setPageBackground("");
                      }}
                    >
                      Clear
                    </Button>
                  </Col>
                </Row>
              </div>
              <div className="mb-3">
                <div className="customize-prop-sec">
                  <label className="mb-2">Fields Varaint</label>
                  <Select
                    isClearable
                    placeholder={"Select type"}
                    value={fieldType || ""}
                    onChange={(e) => {
                      setFieldType(e);
                      onClickSetFieldType(e?.value);
                    }}
                    options={fieldVariantOptions}
                  />
                </div>
              </div>
              <div className="mb-1">
                <div className="customize-prop-sec mb-0">
                  <label className="mb-2">OnScroll Animation</label>
                  <Select
                    isClearable
                    placeholder={"Select type"}
                    value={scrollAnimationType || ""}
                    onChange={(e) => {
                      setScrollAnimationType(e);
                    }}
                    options={scrollAnimationOtions}
                  />
                </div>
              </div>
            </div>

            <div className="inspector-section-card mb-0">
              <span className="inspector-section-title">Typography &amp; Navigation</span>
              <Row className="g-2">
                <Col lg={6} md={6}>
                  <button
                    className="font-select-btn w-100"
                    onClick={() => {
                      setFontModal(true);
                    }}
                  >
                    {selectedFont && "Selected font -"}{" "}
                    {selectedFont?.split("-").join(" ") || "Select Font Family"}
                  </button>
                </Col>
                <Col lg={6} md={6}>
                  <button
                    className="font-select-btn w-100"
                    onClick={() => {
                      setNavSettings(true);
                    }}
                  >
                   <TbLayoutNavbarCollapse size={18} /> Navbar Customization
                  </button>
                </Col>
              </Row>
            </div>
          </Container>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
}

export default SettingBox;
