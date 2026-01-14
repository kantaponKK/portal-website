'use server'
 
import {useRouter} from '@/i18n/navigation';
import { QueryParams } from 'next-intl/navigation';
const router = useRouter();
 
type AllowedPathnames = "/login" | "/cdd-big-data" | "/request-data" | "/four-dimension" | { pathname: "/login"; query?: QueryParams } | { pathname: "/cdd-big-data"; query?: QueryParams } | { pathname: "/request-data"; query?: QueryParams } | { pathname: "/four-dimension"; query?: QueryParams };

export async function navigate(pathname: string) {
  //convert to type for push
  

  // router.push(pathname);
}