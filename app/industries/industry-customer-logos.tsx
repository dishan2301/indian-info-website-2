import Image from 'next/image';
import { customerOrganizations } from '../content';
import styles from './industry-customer-logos.module.css';

type Customer = (typeof customerOrganizations)[number];

export function IndustryCustomerLogos() {
  const groups = new Map<string, Customer[]>();
  for (const customer of customerOrganizations) {
    const group = groups.get(customer.industry);
    if (group) group.push(customer);
    else groups.set(customer.industry, [customer]);
  }

  return (
    <section className="section" aria-labelledby="industry-customers-heading">
      <div className="section-heading">
        <h2 id="industry-customers-heading">Customers by industry</h2>
      </div>
      <div className={styles.groups}>
        {Array.from(groups, ([industry, group]) => (
          <div className={styles.group} key={industry}>
            <h3>{industry}</h3>
            <ul className={styles.logos}>
              {group.map((customer) => (
                <li key={customer.name}>
                  <Image src={customer.logo} alt={customer.name} width={118} height={50} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
