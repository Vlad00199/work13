import CV from './Home';
import Header from './Header';

export default function Layout({children}){
    return(
        <div className='red'>
      <CV />
      <div className='black'>
      <Header />
{children}
      </div>
        </div>
    )
}