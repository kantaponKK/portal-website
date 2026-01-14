export const idCardBeautify = (idCard: string) => {
  return (
    idCard.substring(0, 3) +
    "-" +
    idCard.substring(3, 7) +
    "-" +
    idCard.substring(7, 10) +
    "-" +
    idCard.substring(10, 12) +
    "-" +
    idCard.substring(12, 13)
  );
};

export const mobileBeautify = (mobileNo: string) => {
  return (
    mobileNo.substring(0, 3) +
    "-" +
    mobileNo.substring(3, 6) +
    "-" +
    mobileNo.substring(6)
  );
};
 interface CheckTypeAgency {
  type: string;
  government: string;
  private: string;
}
export const checkTypeAgency = ({ input }: { input: CheckTypeAgency }) => {
  return `${input.type}` === "private_company"
    ? input.private
    : input.government;
};

export function convertStatus(status: string) {
  if (status === "active") {
    return "Active";
  } else {
    return "Inactive";
  }
}