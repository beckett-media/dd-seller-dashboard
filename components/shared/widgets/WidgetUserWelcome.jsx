import React from 'react';
import { useSelector } from 'react-redux';
const { default: awsS3Const } = require('~/contants/app');

import { getUserInfo } from '~/store/auth/selectors';
import { Avatar } from 'antd';
import Link from 'next/link';

const WidgetUserWelcome = ({ dark }) => {
  const userInfo = useSelector(getUserInfo);

  const photo =
    userInfo?.profilePicture &&
    `${awsS3Const.s3BucketBaseUrl}/${userInfo.profilePicture}`;

  const name = userInfo?.fullName || userInfo?.username || '';

  return (
    <div className={`ps-block--user-wellcome ${dark ? 'dark' : ''}`}>
      <div className="ps-block__left">
        {userInfo?.profilePicture ? (
          <Avatar size="large" src={photo} alt=""></Avatar>
        ) : (
          <Avatar size="large" alt="">
            {((name || '').charAt(0) || '').toUpperCase()}
          </Avatar>
        )}
      </div>
      <div className="ps-block__right">
        <p>
          Hello,<Link href="/profile">{name}</Link>
        </p>
      </div>
    </div>
  );
};

export default WidgetUserWelcome;
