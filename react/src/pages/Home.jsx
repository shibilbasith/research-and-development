import { useQueries, useQuery, useSuspenseQueries, useSuspenseQuery } from '@tanstack/react-query';
import { getProducts, getUsers } from '../services/homeService';

const Home = () => {
  // const { data: welcomeMessage } = useQuery({ ...getUsers(), enabled: true });
  // const { data: welcomeMessage } = useQuery(getUsers());

  // Using useQueries to run multiple queries in parallel
  // const [{ data: usersData }, { data: productsData }] = useQueries({
  //   queries: [{ ...getUsers(), enabled: true }, getProducts()],
  // });

  // Using useSuspenseQueries to run multiple queries in parallel with suspense
  // gets rendered until all of the queries finished
  // this is best method. parallely fetch first, wait for both to finish then render
  // const [{ data: usersData }, { data: productsData }] = useSuspenseQueries({
  //   queries: [getUsers(), getProducts()],
  // });

  // The getProducts query will wait for getUsers to finish:
  // ensuring there is no impact on rendering
  // const { data: productsData } = useSuspenseQuery(getProducts()); // this runs first
  // const { data: usersData } = useQuery(getUsers()); // this waits for the above to finish (no need of enabled flag)

  const [{ data: usersData }, { data: productsData }] = useQueries({
    queries: [getUsers(), getProducts()],
  });

  return (
    <>
      <div>Username: {usersData?.user.username}</div>
      <div>Product Name: {productsData?.map(product => product.name).join(', ')}</div>
    </>
  );
};
``;
export default Home;
