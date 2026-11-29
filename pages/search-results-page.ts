import { Locator, Page } from '@playwright/test';
import { searchData } from '../data/products';


export class SearchResultPage {
    readonly page : Page;


    constructor(p : Page){
        this.page = p;
    }

    searchHeading(term: string) : Locator {
        return this.page.getByRole('heading', { name: `Searched for: ${term}` });
    }

}
