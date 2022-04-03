import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import SimpleCrypto from 'simple-crypto-js';
import { login } from '~/store/auth/action';
var simpleCrypto = new SimpleCrypto('myTotalySecretKey');

const CrossOriginLogin = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { auth } = router.query;
  useEffect(() => {
    if (auth) {
      let tokens = simpleCrypto.decrypt(decodeURIComponent(auth));
      dispatch(login({ tokens }));
      router.replace(router.asPath, undefined, { shallow: true });
    }
  }, [auth, dispatch, router]);

  return null;
};

export default CrossOriginLogin;
