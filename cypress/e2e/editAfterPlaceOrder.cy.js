import "../support/commands";
import {
    applyCoupon,
    assertFileDownloaded,
    clickBuyNow,
    clickEditButton,
    clickFirstDownloadFormat,
    completeOrder,
    editOrderText,
    enterProductName,
    openCoupon,
    saveChangesAndDownload,
    selectFirstProduct,
    verifyDownloadSection,
    verifyTitleDownloadModal,
    visitCategory
} from "../support/pages/loginPage";

it('Verify that user able to edit template after place order', () => {

    visitCategory()
    selectFirstProduct();
    enterProductName('Testing');
    clickBuyNow();

    openCoupon();
    applyCoupon('freezurech');
    completeOrder();
    verifyTitleDownloadModal();
    clickEditButton();

    editOrderText('Testing QA');
    saveChangesAndDownload();
    verifyDownloadSection();
    clickFirstDownloadFormat();
    assertFileDownloaded('Hazmoona_Poster.pdf');

})