import { BaseURL } from "@/utils/BaseUrl";
import { capitalizeFLetter, formattedDate } from "@/utils/commonFunction.utils";
import { Modal } from "antd";
import axios from "axios";
import Link from "next/link";

import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const JobDescription = () => {
  const { id } = useParams();
  const router = useRouter();
  const [SingleData, setSingleData] = useState({});
  const [token, setToken] = useState("");
  const [userId, setUserId] = useState("");
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  useEffect(() => {
    const Token = localStorage.getItem("token");
    setToken(Token);

    const storedUserId = localStorage.getItem("user_id");
    setUserId(storedUserId || "");
  }, []);

  useEffect(() => {
    SingleDatas(id);
  }, [id]);
  const SingleDatas = (id) => {
    const storedToken = localStorage.getItem("token");
    axios
      .get(`${BaseURL}/detail_job_post/${id}/`, {
        headers: storedToken
          ? { Authorization: `Bearer ${storedToken}` }
          : {},
      })
      .then((response) => {
        console.log("✌️response --->", response);
        setSingleData(response.data);
      })
      .catch((error) => {
        console.log("❌error --->", error);
      });
  };

  const isJobOwner = () => {
    if (
      SingleData?.is_owner === true ||
      SingleData?.is_owner === "true" ||
      SingleData?.is_owner === 1
    ) {
      return true;
    }

    const ownerId =
      SingleData?.user_id ??
      SingleData?.posted_by_id ??
      SingleData?.created_by ??
      (typeof SingleData?.user === "object"
        ? SingleData?.user?.id
        : SingleData?.user);

    return Boolean(
      userId && ownerId != null && String(ownerId) === String(userId)
    );
  };

  const formatSalary = (salary) => {
    if (!salary) return "-";
    if (String(salary).trim().toLowerCase() === "not specified") {
      return salary;
    }
    return `₹${salary}`;
  };

  const applyLink = String(SingleData?.contact_link || "").trim();

  const handleApplyClick = () => {
    if (token) {
      router.push(`/apply-job/${id}`);
      return;
    }
    setShowLoginPopup(true);
  };

  return (
    <section className="jd-page container section-pad">
      <div className="row gx-4">
        {/* LEFT */}
        <div className="col-lg-8">
          {/* <div className="jd-main-card p-4 "> */}
          {/* Header */}
          <div className="rbt-shadow-box bg-liblue">
            <div className="d-flex align-items-start justify-content-between jd-header ">
              <div>
                <h1 className="jd-title">{SingleData.job_title}</h1>
                <div className="jd-company-line">
                  <span className="jd-company">
                    {SingleData.other_industry ? SingleData.other_industry : SingleData.industry}
                  </span>
                  <span className="jd-dot">—</span>
                  <span className="jd-location">
                    {SingleData.other_location ? SingleData.other_location : SingleData.location}
                  </span>
                  <div className="jd-posted">
                    Posted on {formattedDate(SingleData.posted_on)}
                  </div>
                </div>
              </div>

              <div className="d-flex align-items-start gap-2 jd-action-group">
                {(SingleData?.id || SingleData?.job_title) && !isJobOwner() && (
                  applyLink ? (
                    <a
                      href={applyLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rbt-btn btn-gradient radius-round sm-btn"
                    >
                      Apply Now
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="rbt-btn btn-gradient radius-round sm-btn"
                      onClick={handleApplyClick}
                    >
                      Apply Now
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Meta / Stats */}
            <div className="jd-stats row  mt-4 ">
              <div className="col-3">
                <div className="jd-stat-label">Compensation</div>
                <div className="jd-stat-value">
                  {formatSalary(SingleData.salary_package)}
                </div>
              </div>

              <div className="col-3">
                <div className="jd-stat-label">Job Type</div>
                <div className="jd-stat-value">{SingleData.post_type}</div>
              </div>
              <div className="col-3">
                <div className="jd-stat-label">Experience</div>
                <div className="jd-stat-value">
                  {SingleData.experience_level_from} to{" "}
                  {SingleData.experience_level_to} years
                </div>
              </div>

              <div className="col-3">
                <div className="jd-stat-label">Application ends on</div>
                <div className="jd-stat-value">
                  {SingleData.dead_line?formattedDate(SingleData.dead_line):"-"}
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="mt-3">
              <h4 className="jd-section-title">Skills</h4>
              <div className="jd-tags">
                {SingleData.skills?.map((t) => (
                  <span className="jd-tag" key={t}>
                    {t?.trim?.().toLowerCase() === "others"
                      ? SingleData.other_skill || t
                      : t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Role Overview */}
          <div className="jd-section mt-4 rbt-shadow-box">
            <h4 className="jd-section-title">Role Description</h4>
            <p className="jd-text mb-2">
              <b>Role Name: </b>
              {SingleData?.other_role ? SingleData.other_role : SingleData?.role}
            </p>
            <p className="jd-text">
              <b>Description: </b>
              {SingleData?.job_description}
            </p>
          </div>

          {/* Responsibilities */}
          <div className="jd-section mt-4 rbt-shadow-box">
            <h4 className="jd-section-title">Contact Details</h4>
            <p className="jd-text mb-2">
              <b>Email: </b>
              {SingleData?.contact_email}
            </p>
            {SingleData?.contact_link && (
              <p className="jd-text">
                <b>Link: </b>
                <Link href={`${SingleData?.contact_link}`}>
                  {SingleData?.contact_link}
                </Link>
              </p>
            )}
            {/* <ul className="jd-list">
              <li>
                Build high-quality, reusable components with React/Next.js.
              </li>
              <li>Optimize performance and accessibility (Core Web Vitals).</li>
              <li>
                Collaborate with design and product to ship features quickly.
              </li>
              <li>Write tests and participate in code reviews.</li>
              <li>
                Mentor junior developers and contribute to best practices.
              </li>
            </ul> */}
          </div>
          {/* </div> */}
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="col-lg-4 mt-4 mt-lg-0 ">
          <div className="jd-side-card mb-4 rbt-shadow-box">
            <div className="jd-side-title">Industry</div>
            <div className="jd-side-company fw-bold">
              {SingleData?.other_industry ? SingleData.other_industry : SingleData?.industry}
            </div>
            <div className="jd-side-small">
              location: {SingleData?.other_location ? SingleData.other_location : SingleData?.location}
            </div>
            <div className="jd-side-small">
              Role: {SingleData?.other_role ? SingleData.other_role : SingleData?.role}
            </div>
            <div className="jd-side-small">
              Posted By: {capitalizeFLetter(SingleData?.posted_by)}
            </div>
          </div>

          {/* <div className="jd-side-card mb-4 rbt-shadow-box">
            <div className="jd-side-title">Recruiter Notes</div>
            <div className="jd-side-text">
              We encourage all applicants to highlight their skills, strengths,
              and achievements. Whether you are starting your career or bringing
              years of experience, share examples of your work, projects, or
              learning journey.
            </div>
          </div> */}
        </div>
      </div>

      <Modal
        open={showLoginPopup}
        onCancel={() => setShowLoginPopup(false)}
        footer={null}
        centered
      >
        <h5 className="mb-3">Login required</h5>
        <p className="mb-4">Please login to apply for this job.</p>
        <div className="d-flex justify-content-end gap-2">
          <button
            type="button"
            className="rbt-btn btn-border-gradient radius-round sm-btn"
            onClick={() => setShowLoginPopup(false)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="rbt-btn btn-gradient radius-round sm-btn"
            onClick={() => {
              setShowLoginPopup(false);
              router.push("/login");
            }}
          >
            Login
          </button>
        </div>
      </Modal>
    </section>
  );
};

export default JobDescription;
