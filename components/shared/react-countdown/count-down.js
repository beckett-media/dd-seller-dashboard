import Countdown from 'react-countdown';
import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { Tag } from 'antd';
import {
  CheckCircleOutlined,
  SyncOutlined,
  ClockCircleOutlined,
  CheckCircleTwoTone,
  ClockCircleTwoTone,
} from '@ant-design/icons';
import { bidStarted, getDifferenceInDays } from '~/utilities/time';

const CountDown = ({ bidStart, bidEnd }) => {
  const [bidActive, setBidActive] = useState(false);

  useEffect(() => {
    if (bidStarted(bidStart, bidEnd)) {
      setBidActive(true);
    } else {
      setBidActive(false);
    }
  }, []);

  const beforeStartRenderer = ({ hours, minutes, seconds, completed }) => {
    const startDate = moment(bidStart).format('dddd, MMMM Do YYYY, h:mm:ss a');

    if (getDifferenceInDays(bidStart) < 1)
      return (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}>
          <ClockCircleTwoTone
            style={{
              marginTop: -15,
              marginRight: 5,
              fontSize: '15px',
            }}
          />
          <div style={{ marginTop: 15 }}>
            <p>Time Left to Start</p>
            <p style={{ color: '#7A8088', marginTop: -15 }}>
              {hours} : {minutes} : {seconds}
            </p>
          </div>
        </div>
      );
    else return <p style={{ color: '#7A8088' }}>Starting in: {startDate}</p>;
  };

  const bidEndingRenderer = ({ hours, minutes, seconds, completed }) => {
    if (completed) {
      return (
        <>
          <Tag icon={<CheckCircleOutlined />} color="success">
            Auction Closed
          </Tag>
        </>
      );
    }
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
        }}>
        <div>
          <SyncOutlined
            style={{
              marginTop: -15,
              marginRight: 5,
              fontSize: '15px',
            }}
            spin
          />
        </div>
        <div style={{ marginTop: 15 }}>
          <p>Ending in</p>
          <p style={{ color: '#7A8088', marginTop: -15 }}>
            {hours} : {minutes} : {seconds}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#7A8088',
      }}>
      {bidActive && <Countdown date={bidEnd} renderer={bidEndingRenderer} />}

      {!bidActive && (
        <Countdown
          date={bidStart}
          renderer={beforeStartRenderer}
          onComplete={() => {
            setBidActive(true);
          }}
        />
      )}
    </div>
  );
};
export default CountDown;
