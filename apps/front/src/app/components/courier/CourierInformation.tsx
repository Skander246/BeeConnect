import Page from '@components/layout/Page';

interface CourierInformationProps {
  firstName?: string;
  lastName: string;
}

const CourierInformation = (props: CourierInformationProps) => {
  return (
    <div>
      <div>{props.firstName} </div>
    </div>
  );
};

export default CourierInformation;
