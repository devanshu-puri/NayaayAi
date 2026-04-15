export function calculateLimitation(case_type: string, date_of_cause_of_action: Date): any {
  const causeDate = new Date(date_of_cause_of_action);
  let limitationYears = 3; // default
  let applicableSection = "Article 113, Limitation Act 1963";

  // Detailed logic based on prompt instructions
  const typeMap: Record<string, { years?: number, months?: number, section: string }> = {
    'money_recovery': { years: 3, section: 'Article 18, Limitation Act 1963' },
    'civil_suits': { years: 3, section: 'Limitation Act 1963' },
    'property': { years: 12, section: 'Article 65, Limitation Act 1963' },
    'contract_breach': { years: 3, section: 'Article 55, Limitation Act 1963' },
    'consumer_complaint': { years: 2, section: 'Section 69, Consumer Protection Act 2019' },
    'cheque_bounce': { months: 1, section: 'Section 138, NI Act 1881' },
    'mact': { months: 6, section: 'Motor Vehicles Act 1988' },
    'service_matters': { years: 3, section: 'Administrative Tribunals Act / Limitation Act' },
  };

  const rule = typeMap[case_type.toLowerCase()];
  if (rule) {
    if (rule.years !== undefined) limitationYears = rule.years;
    applicableSection = rule.section;
  }

  const limitationEndDate = new Date(causeDate);
  if (rule && rule.months) {
    limitationEndDate.setMonth(limitationEndDate.getMonth() + rule.months);
  } else {
    limitationEndDate.setFullYear(limitationEndDate.getFullYear() + limitationYears);
  }

  const currentDate = new Date();
  const diffTime = limitationEndDate.getTime() - currentDate.getTime();
  const days_remaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  const is_expired = days_remaining < 0;
  const urgent_action_required = !is_expired && days_remaining <= 30;
  const condonation_possible = is_expired;

  return {
    limitation_end_date: limitationEndDate.toISOString(),
    days_remaining,
    is_expired,
    applicable_section: applicableSection,
    condonation_possible,
    urgent_action_required
  };
}
