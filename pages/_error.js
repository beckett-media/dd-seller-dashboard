function Error({ statusCode }) {
  return (
    <p>
      {statusCode
        ? `An error ${statusCode} occurred on server`
        : 'An error occurred on client'}
    </p>
  );
}
Error.getInitialProps = ({ req, res, err }) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
  // Only require Rollbar and report error if we're on the server
  if (!typeof window === 'undefined') {
    console.log('Reporting error to Rollbar...');
    const Rollbar = require('rollbar');
    const rollbar = new Rollbar('27829e4a4eae472b9998473956310ccf');
    rollbar.error(err, req, (rollbarError) => {
      if (rollbarError) {
        console.error('Rollbar error reporting failed:');
        console.error(rollbarError);
        return;
      }
      console.log('Reported error to Rollbar');
    });
  }
  return { statusCode };
};
export default Error;
