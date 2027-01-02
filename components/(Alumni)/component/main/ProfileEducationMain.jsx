import React, { useEffect, useState } from "react";

import MembersLoginCard from "./MembersLoginCard";
import Link from "next/link";
import { message } from "antd";
import { useRouter } from "next/navigation";
import { memberType, registeredMember } from "@/utils/constant.utils";
import Models from "@/imports/models.import";
import {
  objIsEmpty,
  setDropdownData,
  useSetState,
  validateForm,
} from "@/utils/commonFunction.utils";
import useDebounce from "@/commonComponents/useDebounce";
import { usePathname } from "next/navigation";
import FormField from "@/commonComponents/FormFields";
import { TeamData } from "@/utils/constant.utils";
import Image from "next/image";
import Pagination from "@/commonComponents/Pagination";
import axios from "axios";
import { BaseURL } from "@/utils/BaseUrl";

const ProfileEducationMain = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    skills: "",
    other_skill: "",
    other_skills: "",
    institute: "",
    degree: "",
    location: "",
    other_location: "",
    start_year: "",
    end_year: null,
    is_currently_pursuing: false,
  });
  const [errMsg, setErrMsg] = useState({});
  const [messageApi, contextHolder] = message.useMessage();
  const [skills, setSkills] = useState([]);
  const [memberId, setMemberId] = useState(null);
  const [memberSkills, setMemberSkills] = useState([]);
  const [institute, setInstitute] = useState([]);
  const [location, setLocation] = useState([]);

  const [state, setState] = useSetState({
    currenSkillPage: 1,
    hasSkillLoadMore: null,
    currenInstitutionPage: 1,
    hasInstitutionLoadMore: null,
    currenLocationPage: 1,
    hasLocationLoadMore: null,
    btnLoading: false,
  });

  useEffect(() => {
    const MemberId =
      localStorage.getItem("member_id") || localStorage.getItem("memberId");
    setMemberId(MemberId);
  }, []);

  // useEffect(() => {
  //   const AlumniEducation = localStorage.getItem("isAlumniEducation");
  //   console.log("✌️AlumniEducation --->", AlumniEducation);

  //   AlumniEducation == true ||
  //     (AlumniEducation == "true" && router.push("/profile-experience"));
  // });

  useEffect(() => {
    if (memberId !== null) {
      getMemberSkills();
      getExistingEducation();
    }
  }, [memberId]);

  useEffect(() => {
    GetSkills();
    GetInstitute();
    GetLocation();
  }, []);

  const GetSkills = async () => {
    try {
      const res = await Models.job.skillList();
      const SkillsOption = res?.results?.map((skill) => ({
        value: skill.skill_id,
        label: skill.skill,
      }));
      setSkills(SkillsOption);
      setState({ hasSkillLoadMore: res?.next });
    } catch (error) {
      console.log("✌️error --->", error);
    }
  };

  const GetInstitute = async () => {
    try {
      const res = await Models.masters.institutions();
      const dropdown = setDropdownData(res?.results, "title");
      setInstitute(dropdown);
      setState({
        hasInstitutionLoadMore: res?.next,
      });
    } catch (error) {
      console.log("✌️error --->", error);
    }
  };

  const GetLocation = async () => {
    try {
      const res = await Models.masters.locationList(1);
      const dropdown = setDropdownData(res?.results, "location");
      setLocation(dropdown);
      setState({
        hasLocationLoadMore: res?.next,
      });
    } catch (error) {
      console.log("✌️error --->", error);
    }
  };

  const getMemberSkills = async () => {
    try {
      const res = await Models.member.member_skills(memberId);
      setMemberSkills(res?.results);
    } catch (error) {
      console.log("✌️error --->", error);
    }
  };

  const getExistingEducation = async () => {
    try {
      const res = await Models.member.member_education(memberId);
      const latest = res?.results?.[0];
      if (!latest) return;
      // Use detail endpoint (same as edit page) to get nested objects for selects
      const detail = await axios.get(
        `${BaseURL}/update_member_education/${latest.id}/`,
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      const d = detail.data;
      setFormData({
        skills: "",
        other_skill: d.other_skill || d.other_skills || "",
        other_skills: d.other_skills || d.other_skill || "",
        institute: d.institute ? { value: d.institute.id, label: d.institute.title } : "",
        degree: d.degree || "",
        location: d.location ? { value: d.location.id, label: d.location.location } : "",
        other_location: d.other_location || "",
        start_year: d.start_year || "",
        end_year: d.end_year || null,
        is_currently_pursuing: d.is_currently_pursuing || false,
      });
    } catch (error) {
      console.log("✌️error --->", error);
    }
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (value) setErrMsg((prev) => ({ ...prev, [name]: "" }));
  };

  const saveSelectedSkill = async () => {
    if (!formData.skills?.value) return true;

    const isOthersSkill =
      formData.skills?.label?.trim().toLowerCase() === "others";
    if (isOthersSkill && !formData.other_skill?.trim()) {
      setErrMsg((prev) => ({ ...prev, other_skill: "Enter This Field" }));
      return false;
    }

    const body = {
      skill_id: formData.skills.value,
      member_id: memberId,
      other_skill: isOthersSkill ? formData.other_skill : "",
    };

    try {
      const res = await axios.post(`${BaseURL}/create_member_skill/`, body, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (res?.data?.message) {
        messageApi.open({
          type: "success",
          content: res.data.message,
        });
      }
      getMemberSkills();
      return true;
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to save skill. Please try again.";
      messageApi.open({
        type: "error",
        content: errorMessage,
      });
      return false;
    }
  };

  const handleEducationSubmit = async (e) => {
    e.preventDefault();

    const validationRules = {
      institute: {
        required: true,
      },
      degree: {
        required: true,
      },
      start_year: {
        required: true,
      },
      ...(memberSkills?.length === 0 ? { skills: { required: true } } : {}),
    };

    const isValid = validateForm(formData, validationRules, setErrMsg);
    if (!isValid) return;

    const isOthersSkill =
      formData.skills?.label?.trim().toLowerCase() === "others";
    const isOthersLocation =
      formData.location?.label?.trim().toLowerCase() === "others";
    if (
      formData.skills?.value &&
      isOthersSkill &&
      !(formData.other_skills?.trim() || formData.other_skill?.trim())
    ) {
      setErrMsg((prev) => ({ ...prev, other_skill: "Enter This Field" }));
      return;
    }
    if (isOthersLocation && !formData.other_location?.trim()) {
      setErrMsg((prev) => ({ ...prev, other_location: "Enter This Field" }));
      return;
    }

    const body = {
      member: memberId,
      institute: formData.institute?.value,
      degree: formData.degree,
      location: formData.location?.value || null,
      start_year: formData.start_year,
      end_year: formData.is_currently_pursuing
        ? null
        : formData.end_year || null,
      is_currently_pursuing: formData.is_currently_pursuing,
      other_skills: isOthersSkill
        ? formData.other_skills || formData.other_skill
        : "",
      other_location: isOthersLocation ? formData.other_location : "",
    };

    try {
      setState({ btnLoading: true });

      const skillSaved = await saveSelectedSkill();
      if (!skillSaved) return;

      const res = await axios.post(
        `${BaseURL}/create_member_education/`,
        body,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      messageApi.open({
        type: "success",
        content: res?.data?.message || "Education details saved successfully!",
      });

      await Models.member.syncModules(memberId);

      setFormData({
        skills: "",
        other_skill: "",
        other_skills: "",
        institute: "",
        degree: "",
        location: "",
        other_location: "",
        start_year: "",
        end_year: null,
        is_currently_pursuing: false,
      });

      router.push("/profile-experience");
    } catch (error) {
      console.log("error :", error);
      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "An error occurred. Please try again.";
      messageApi.open({
        type: "error",
        content: errorMessage,
      });
    } finally {
      setState({ btnLoading: false });
    }
  };

  const skillListLoadMore = async () => {
    try {
      if (state.hasSkillLoadMore) {
        const res = await Models.job.skillList(state.currenSkillPage + 1);
        const SkillOption = res?.results?.map((skill) => ({
          value: skill.skill_id,
          label: skill.skill,
        }));
        setSkills([...skills, ...SkillOption]);
        setState({
          currenSkillPage: state.currenSkillPage + 1,
          hasSkillLoadMore: res.next,
        });
      }
    } catch (error) {
      console.log("error: ", error);
    }
  };

  const institutionListLoadMore = async () => {
    try {
      if (state.hasInstitutionLoadMore) {
        const res = await Models.masters.institutions(
          state.currenInstitutionPage + 1
        );

        const InstitutionOption = setDropdownData(res?.results, "title");
        setInstitute([...institute, ...InstitutionOption]);

        setState({
          currenInstitutionPage: state.currenInstitutionPage + 1,
          hasInstitutionLoadMore: res.next,
        });
      } else {
        setInstitute(institute);
      }
    } catch (error) {
      console.log("error: ", error);
    }
  };

  const locationListLoadMore = async () => {
    try {
      if (state.hasLocationLoadMore) {
        const res = await Models.masters.locationList(state.currenLocationPage + 1);

        const LocationOption = setDropdownData(res?.results, "location");
        console.log("loadmore location res", res);

        setLocation([...location, ...LocationOption]);
        setState({
          currenLocationPage: state.currenLocationPage + 1,
          hasLocationLoadMore: res.next,
        });
      } else {
        setLocation(location);
      }
    } catch (error) {
      console.log("error: ", error);
    }
  };

  const isOthersSkill =
    formData.skills?.label?.trim().toLowerCase() === "others";
  const isOthersLocation =
    formData.location?.label?.trim().toLowerCase() === "others";

  const canGoNext = Boolean(
    (formData.institute?.value || formData.institute) &&
      String(formData.degree || "").trim() &&
      String(formData.start_year || "").trim() &&
      (memberSkills?.length > 0 || formData.skills?.value) &&
      (!isOthersSkill ||
        formData.other_skills?.trim() ||
        formData.other_skill?.trim()) &&
      (!isOthersLocation || formData.other_location?.trim())
  );

  const stepsData = [
    { label: "Profile Photo", icon: "feather-image", className: "active" },
    { label: "Educational Details", icon: "feather-book", className: "active" },
    { label: "Experience", icon: "feather-briefcase " },
    { label: "Contact", icon: "feather-phone-forwarded" },
    { label: "Milestone", icon: "feather-star" },
  ];

  return (
    <div className="rbt-dashboard-area section-pad">
      {contextHolder}
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-11 col-xl-10">
            <div className="row g-5">
              <div className="col-lg-3 d-sidebar">
                <div className="rbt-default-sidebar sticky-top rbt-shadow-box rbt-gradient-border">
                  <div className="inner">
                    <div className="content-item-content">
                      <div className="rbt-default-sidebar-wrapper">
                        <div className="custom-stepper container">
                          <ul className="stepper-list list-unstyled">
                            {stepsData.map((step, index) => (
                              <li key={index} className="stepper-item d-flex">
                                <div className="stepper-left">
                                  <div
                                    className={`stepper-circle ${step.className ? "active" : ""
                                      }`}
                                  >
                                    <i className={`${step.icon}`}></i>
                                  </div>
                                  {index < stepsData.length - 1 && (
                                    <div
                                      className={`stepper-line ${step.className ? "completed" : ""
                                        }`}
                                    ></div>
                                  )}
                                </div>
                                <div className="stepper-content">
                                  <span
                                    className={`stepper-text ${step.className ? "active" : ""
                                      }`}
                                  >
                                    {step.label}
                                  </span>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-9">
                <div className="rbt-video-area bg-color-white overflow-hidden event-form rbt-shadow-box">
                  <div className="container">
                    <div className="row row--15 gy-5">
                       <div className="section-title d-flex justify-content-between">
                          <h4 className="rbt-title-style-3 mb-0">
                            Highest Educational Details
                            <div
                              className="text-gray mt-2"
                              style={{ fontSize: "14px" }}
                            >
                              Please add details of your highest level of qualification. If you have already submitted the details earlier, please add second highest educational qualification details. <br /> <br />
                              {/* You may <Link href={"/profile-experience"}>
                              skip this step if not applicable.
                              </Link>  */}
                            </div>
                          </h4>

                         
                        </div>
                      <div className="form-wrapper">
                        <div className=" contact-form-style-1 max-width-auto py-0 px-3">
                          <form
                            id="contact-form"
                            className="rainbow-dynamic-form max-width-auto"
                            onSubmit={(e) => handleEducationSubmit(e)}
                          >
                            {/* Left Column */}
                            <div className="form-grid">
                              <div className="">
                                <FormField
                                  type="loadMoreSelect"
                                  name="institute"
                                  label="Institute"
                                  onChange={(value) => {
                                    setFormData({ ...formData, institute: value });
                                    if (value) setErrMsg((prev) => ({ ...prev, institute: "" }));
                                  }}
                                  value={formData.institute}
                                  options={institute}
                                  error={errMsg?.institute}
                                  required
                                  loadMore={() => institutionListLoadMore()}
                                />
                              </div>
                              <div className="">
                                <FormField
                                  type="text"
                                  name="degree"
                                  label="Degree"
                                  // className={"applicant-input"}
                                  onChange={handleChange}
                                  value={formData.degree}
                                  error={errMsg?.degree}
                                  required
                                />
                              </div>

                              <div className="">
                                <FormField
                                  type="text"
                                  name="start_year"
                                  label="Start Year"
                                  // className={"applicant-input"}
                                  onChange={handleChange}
                                  value={formData.start_year}
                                  error={errMsg?.start_year}
                                  required={true}
                                />
                              </div>


                              <div className="w-100 mt--50">
                                <input
                                  type="checkbox"
                                  name="is_currently_pursuing"
                                  onChange={handleChange}
                                  checked={
                                    formData?.is_currently_pursuing || false
                                  }
                                  id="currentlyPursuing"
                                />
                                <label
                                  htmlFor={`currentlyPursuing`}
                                  style={{
                                    marginRight: "5px",
                                    color: "black",
                                    marginTop: "2px",
                                  }}
                                >
                                  Currently Pursuing?
                                </label>
                              </div>




                              {formData?.is_currently_pursuing !== true && (
                                <div className="">
                                  <FormField
                                    type="text"
                                    name="end_year"
                                    label="End Year"
                                    // className={"applicant-input"}
                                    onChange={handleChange}
                                    value={formData.end_year}
                                    error={errMsg?.end_year}
                                  />
                                </div>
                              )}


                              <div className="">
                                <FormField
                                  type="loadMoreSelect"
                                  name="location"
                                  label="Location"
                                  // className={"applicant-input"}
                                  onChange={(value) => {
                                    setFormData({ ...formData, location: value, other_location: "" });
                                    if (value) setErrMsg((prev) => ({ ...prev, location: "", other_location: "" }));
                                  }}
                                  value={formData.location}
                                  options={location}
                                  error={errMsg?.location}
                                  loadMore={() => locationListLoadMore()}
                                  othersValue={formData.other_location}
                                  onOthersChange={(value) => {
                                    setFormData((prev) => ({ ...prev, other_location: value }));
                                    if (value) setErrMsg((prev) => ({ ...prev, other_location: "" }));
                                  }}
                                  othersError={errMsg?.other_location}
                                  othersPlaceholder="Specify Location"
                                />
                              </div>


                            </div>

                            <div className="mt-4 
                            d-flex justify-content-center align-items-end gap-5 w-100">
                              <div  style={{ width: "100%" }}
                              // style={{ width: "250%" }}
                              >
                                <FormField
                                  label="Skills"
                                  name="skills"
                                  type="loadMoreSelect"
                                  // className="applicant-input"
                                  placeholder="Enter Skills"
                                  onChange={(value) => {
                                    setFormData({ ...formData, skills: value, other_skill: "", other_skills: "" });
                                    if (value) setErrMsg((prev) => ({ ...prev, skills: "", other_skill: "", other_skills: "" }));
                                  }}
                                  options={skills}
                                  value={formData.skills}
                                  // isMulti={true}
                                  required={!memberSkills?.length}
                                  loadMore={() => skillListLoadMore()}
                                  othersValue={formData.other_skill}
                                  onOthersChange={(value) => {
                                    setFormData((prev) => ({ ...prev, other_skill: value, other_skills: value }));
                                    if (value) setErrMsg((prev) => ({ ...prev, other_skill: "", other_skills: "" }));
                                  }}
                                  othersError={errMsg?.other_skill}
                                  othersPlaceholder="Specify Skill"
                                />



                              </div>
                              {/* <button
                                type="submit"
                                className="rbt-btn btn-md btn-gradient hover-icon-reverse "
                                style={{ cursor: "pointer", width: "100%" }}
                              >
                                Add Skills
                              </button> */}


                            </div>

                            <div className="jd-tags mt-3 mb-5 ">
                              {memberSkills?.map((item, index) => (

                                <span key={index} className="jd-tag">{item?.other_skill || item?.other_skills || item?.skill_name}</span>

                              )

                              )}
                            </div>

                            <div className="form-submit-group d-flex justify-content-between flex-wrap">
                              <div className="d-flex justify-content-between">
                                <Link
                                  href="/profile-photograph"
                                  className="rbt-btn btn-md btn-gradient hover-icon-reverse "
                                >
                                  <span className="icon-reverse-wrapper">
                                    <span className="btn-text">Back</span>
                                    <span className="btn-icon">
                                      <i className="feather-arrow-right"></i>
                                    </span>
                                    <span className="btn-icon">
                                      <i className="feather-arrow-left"></i>
                                    </span>
                                  </span>
                                </Link>
                                <button
                                  name="submit"
                                  type="submit"
                                  id="submit"
                                  disabled={state.btnLoading}
                                  className={`rbt-btn btn-md btn-gradient hover-icon-reverse ms-2 ${state.btnLoading ? "loading" : ""}`}
                                >
                                  <span className="icon-reverse-wrapper">
                                    <span className="btn-text">
                                      {state.btnLoading ? "Saving..." : "Save and Continue"}
                                    </span>
                                    <span className="btn-icon">
                                      <i className="feather-arrow-right"></i>
                                    </span>
                                    <span className="btn-icon">
                                      <i className="feather-arrow-right"></i>
                                    </span>
                                  </span>
                                </button>

                              </div>

                              {canGoNext && (
                                <div className="rbt-card-bottom">
                                  <Link
                                    className="rbt-btn-link color-primary"
                                    href="/profile-experience"
                                  >
                                    {" "}
                                    Go to Next Step
                                    <i className="feather-arrow-right"></i>
                                  </Link>
                                </div>
                              )}
                            </div>
                          </form>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileEducationMain;
