import React from "react";
import axios from "axios";
import { Avatar, Upload, Spin, Row, notification } from "antd";
import { useDispatch } from "react-redux";
import { updateProfilePhoto } from "~/store/userInfo/action";
import { useState } from "react";
import AwsS3Repository from "~/repositories/AwsS3Repository";
import { useEffect } from "react";
const { default: awsS3Const } = require("~/contants/app");

const AvatarUpload = ({ profilePhoto }) => {
  const [isloadingComplete, setLoading] = useState(true);

  useEffect(() => {
    setLoading(profilePhoto + 2);
  }, [profilePhoto]);

  const dispatch = useDispatch();

  const onChange = async (info) => {
    if (!info.event && info.file.status === "uploading") {
      let parts = info.file.name.split(".");

      const data = await AwsS3Repository.getProfilePicPreSignedURL(
        info.file.type,
        info.file.name,
        parts[parts.length - 1]
      );
      if (data) {
        const { url, fields } = data.post;
        const formData = new FormData();

        Object.entries({ ...fields, file: info.file.originFileObj }).forEach(
          ([key, value]) => {
            formData.append(key, value);
          }
        );

        try {
          let resp = await axios.post(url, formData);
          if (resp?.status === 204) {
            dispatch(updateProfilePhoto(fields.key.replace("public/", "")));
          } else {
            notification.error({ message: "Upload failed." });
          }
        } catch (error) {
          notification.error({ message: "Please try again later" });
        }
      } else {
        notification.error({ message: "Not able to Upload" });
      }
    }
  };

  return (
    <>
      <Upload
        showUploadList={false}
        accept="image/png,image/jpeg"
        multiple={false}
        maxCount={1}
        onChange={onChange}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Avatar
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            // {...(profilePhoto && isloadingComplete
            //   ? {
            //       src:
            //         typeof isloadingComplete === "string"
            //           ? isloadingComplete
            //           : url,
            //     }
            //   : {})}

            size={200}
            src={
              profilePhoto
                ? `${awsS3Const.s3BucketBaseUrl}/${profilePhoto}`
                : ""
            }
          >
            {!isloadingComplete ? <Spin /> : <p>Upload your Profile Pic</p>}
          </Avatar>
        </div>
      </Upload>
    </>
  );
};

export default AvatarUpload;
