import React from 'react';
import Head from 'next/head';

const ContainerAuctionProductDetail = ({ children, title }) => {
    let titleView;
    if (title !== null) {
        titleView = process.env.title + ' | ' + title;
    } else {
        titleView = process.env.title + ' | ' + process.env.titleDescription;
    }

    return (
        <div className="martfury">
            <Head>
                <title>{titleView}</title>
            </Head>
            <main>{children}</main>
            {/* <Newletters /> */}
            {/* <FooterFullwidth /> */}
        </div>
    );
};

export default ContainerAuctionProductDetail;
