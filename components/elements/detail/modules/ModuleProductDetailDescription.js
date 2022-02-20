import React from 'react';

const ModuleProductDetailDescription = ({ product }) => {
  const gradeData = [
    { key: 'cardType', title: 'Type' },
    { key: 'modelNo', title: 'Set Name' },
    { key: 'brand', title: 'Brand' },
    { key: 'year', title: 'Year' },
    { key: 'serialNumber', title: 'Serial Number' },
  ];

  return (
    <div className="ps-product__desc">
      <ul className="ps-list--dot">
        <p>{product.description}</p>
      </ul>
      <div
        className="ps-product__grading"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
        }}>
        {gradeData.map(({ key, title }) => (
          <>
            {product[key] ? (
              <div className="my-3">
                <p className="m-0 mr-5" style={{ fontWeight: 'bold' }}>
                  {title}
                </p>
                {product[key]}
              </div>
            ) : (
              <></>
            )}
          </>
        ))}
      </div>
    </div>
  );
};

export default ModuleProductDetailDescription;
