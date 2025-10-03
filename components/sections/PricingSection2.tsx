'use client';

import { Fragment } from 'react';

type PricingItem = {
  title: string;
  subtitle?: string;
  price: string | number;
};

type PricingSectionProps = {
  id?: string;
  columns?: PricingItem[][]; // 2+ columns of pricing lists
};

const DEFAULT_COLUMNS: PricingItem[][] = [
  [
    { title: 'Swedish Massage', subtitle: '50 Minute Session Packages', price: '$60' },
    { title: 'Combination Massage', subtitle: '60 Minute Session Packages', price: '$65' },
    { title: 'Deep Tissue Massage', subtitle: '45 Minute Session Packages', price: '$65' },
    { title: 'Hot Stone Massage', subtitle: '55 Minute Session Packages', price: '$84' },
    { title: 'Relaxing Massage', subtitle: '60 Minute Session Packages', price: '$55' },
  ],
  [
    { title: 'Aroma- Balance', subtitle: '50 Minute Session Packages', price: '$80' },
    { title: 'Supreme Skicare', subtitle: '60 Minute Session Packages', price: '$119' },
    { title: 'Calming Facial', subtitle: '55 Minute Session Packages', price: '$87' },
    { title: 'Aromatherapy Facial', subtitle: '70 Minute Session Packages', price: '$95' },
    { title: 'Coconut Body', subtitle: '40 Minute Session Packages', price: '$90' },
  ],
];

export default function PricingSection2({
  id = 'best-deals',
  columns = DEFAULT_COLUMNS,
}: PricingSectionProps) {
  return (
    <section id={id} className="pricing-section wide-60">
      <div className="container">
        {/* SECTION TITLE */}
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <div className="section-title mb-60 text-center">
              {/* Transparent Header */}
              <h2 className="tra-header txt-color-02">Best Deal</h2>

              {/* Title */}
              <h3 className="h3-xl txt-color-01">Caring For Your Comforts</h3>

              {/* Text */}
              <p className="p-lg txt-color-05">
                Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero
                tempus, blandit a cursus varius at magna tempor
              </p>
            </div>
          </div>
        </div>

        {/* PRICING TABLES WRAPPER */}
        <div className="pricing-wrapper">
          <div className="row">
            {columns.map((col, ci) => (
              <div key={ci} className="col-lg-6">
                <div className="pricing-1-table">
                  <ul className="pricing-list">
                    {col.map((item, i) => (
                      <li key={`${ci}-${i}`} className="pricing-list-txt">
                        <h5 className="h5-md txt-color-01">{item.title}</h5>
                        {item.subtitle ? (
                          <p className="txt-color-05">{item.subtitle}</p>
                        ) : null}
                        <h4 className="h4-xs pricing-list-amount txt-color-01">{item.price}</h4>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}