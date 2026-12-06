import React, { useContext } from "react";
import { FormContext } from "./FormCreate";
import { fieldsData } from "../utils/customizeOptions";
import { generateId } from "../utils/customizePropFunctions";
import {
  FiAlignLeft,
  FiBox,
  FiCheckSquare,
  FiCreditCard,
  FiDisc,
  FiGlobe,
  FiImage,
  FiList,
  FiMinus,
  FiSliders,
  FiSquare,
  FiStar,
  FiType,
} from "react-icons/fi";

const fieldIcons = {
  input: <FiType size={15} />,
  select: <FiList size={15} />,
  paragraph: <FiAlignLeft size={15} />,
  heading: <FiType size={15} />,
  button: <FiSquare size={15} />,
  divider: <FiMinus size={15} />,
  container: <FiBox size={15} />,
  image: <FiImage size={15} />,
  slider: <FiSliders size={15} />,
  country: <FiGlobe size={15} />,
  checkbox: <FiCheckSquare size={15} />,
  radio: <FiDisc size={15} />,
  card_box: <FiCreditCard size={15} />,
  icon: <FiStar size={15} />,
};

const FieldSection = () => {
  const { forms, setForms, containerId, breakPoint, isPageItem } = useContext(FormContext);
  const noContentTypes = ["stepper", "slider", "container", "card_box"];

  const onClickAddFields = (items) => {
    const updatedForms = forms[breakPoint].map((el, i) => {
      if (containerId == el?.id) {
        return {
          ...el,
          content: [
            ...el?.content,
            { ...items, id: generateId(4), isContainer: true },
          ],
        };
      }
      return el;
    });

    setForms({
      ...forms,
      [breakPoint]:
        containerId == null
          ? [
              ...forms[breakPoint],
              {
                ...items,
                id: generateId(4),
              },
            ]
          : updatedForms,
    });
  };

  const noContentFields = fieldsData.filter((el) => !noContentTypes.includes(el?.type));
  const FilterFieldsData = containerId !== null ? noContentFields : fieldsData;

  return (
    <div className="field-option-sec">
      <div className="field-palette-header">
        <span className="field-palette-title title-2">Components</span>
        <span
          className={`field-target-badge ${
            containerId !== null ? "container-active" : ""
          }`}
        >
          {containerId !== null ? "Into Container" : "Main Canvas"}
        </span>
      </div>
      <div className="field-option-grid">
        {FilterFieldsData?.map((ele, index) => {
          if (isPageItem && ["card_box", "slider"].includes(ele?.type)) {
            return null;
          }
          return (
            <div
              key={index}
              className="field-option"
              onClick={() => onClickAddFields(ele)}
            >
              <span className="field-option-icon">
                {fieldIcons[ele?.type] || <FiBox size={15} />}
              </span>
              <span>{ele?.label_text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FieldSection;
