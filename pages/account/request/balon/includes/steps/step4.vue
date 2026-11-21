<template>
  <div class="row">
    <div class="col-sm-5">
      <div class="row">
        <div class="col-sm-12 my-2">
          <div class="row">
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 1},{'btn-outline-light bg-white': meta.step != 1}]" @click="changeStep(1)">
                <font-icon v-if="meta.step == 1" color="#3022BB" name="check-circle" size="20"/>
              درخواست
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 4},{'btn-outline-light bg-white': meta.step != 4}]" >
                <font-icon v-if="meta.step == 4" color="#3022BB" name="check-circle" size="20"/>
              پرونده
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 3},{'btn-outline-light bg-white': meta.step != 3}]">
                <font-icon v-if="meta.step == 3" color="#3022BB" name="check-circle" size="20"/>
               اعتبارسنجی
              </button>
            </div>
            <div class="col px-1 mb-1">
              <button style="height: 100% !important; line-height: 1;" class="btn border-1 mx-1 btn-sm font-size-10 h-100 w-100" :class="[{'btn-outline-primary bg-primary-subtle': meta.step == 5},{'btn-outline-light bg-white': meta.step != 5}]" >
                <font-icon v-if="meta.step == 5" color="#3022BB" name="check-circle" size="20"/>
              ثبت
              </button>
            </div>
          </div>
        </div>
        <!-- Alert for fields that need correction -->
        <div v-if="hasCorrectionFields" class="col-sm-12 my-2 ">
          <div class="alert alert-danger border-0 d-flex align-items-start p-3 " role="alert">
            <font-icon color="rgb(84.4, 18.8, 18.8)" name="times-circle" size="25" type="regular" />
            <div class="px-3 font-size-12">
              <div v-for="field in correctionFields" :key="field" v-if="correctionFields.length > 0" class="mb-1">
                {{ getCorrectionMessage(field) }}
              </div>
              <div v-else class="mb-1">
                اطلاعات این مرحله نیاز به ویرایش ندارد. فقط کافیست بر روی دکمه ارسال کلیک نمایید
              </div>
            </div>
          </div>
        </div>
       
        <div v-if="hasCorrectionFields" class="col-sm-12 my-2">
          <div class="alert alert-danger border-0 d-flex align-items-start p-3" role="alert">
            <font-icon color="rgb(84.4, 18.8, 18.8)" name="times-circle" size="25" type="regular" />
            <div class="px-3 font-size-12">
              {{ reasonText }}
            </div>
          </div>
        </div>
        <div v-if="occupationType == 'retired'" class="alert alert-info border-0 d-flex align-items-center justify-content-between jobTitleAlert retiredAlert padding-10" role="alert">
          <div>
            <font-icon color="#03A9F4" name="info-circle" size="25" type="regular" />
            <span class="font-size-12"><b>در صورتی که بازنشسته هستید، لطفا «آخرین فیش حقوقی» را در قسمت «مدارک آمدی» و «گردش حساب 6 ماهه اینترنت بانک» خود را در قسمت «پرینت گردش حساب» بارگذاری کنید.</b></span><br>
            <span class="font-size-12">* فیش حقوقی شامل نام،کدملی و میزان حقوق باشد. فیش حقوقی خود را می توانید از سایت تامین اجتماعی (eservices.tamin.ir) دریافت نموده و نیازی به مهر ندارد و می بایست در قسمت سایر مدارک بارگذاری شود.</span><br>
            <span class="font-size-12">* گردش حساب بانکی را از اینترنت بانک دریافت نموده و نیاز به مراجعه به شعبه نمی باشد. مقصود از گردش حساب فایل pdf است که از اینترنت بانک دریافت شده است و شامل واریز،برداشت، مانده حساب و .. به صورت ردیف های پشت هم می باشد. فایلی که تنها شامل واریز و برداشت باشد از طرف کارشناس بانک مورد تایید قرار نخواهد گرفت.</span>
          </div>
        </div>
        <div v-else-if="occupationType == 'employee'" class="alert alert-info border-0 d-flex align-items-center justify-content-between p-2 jobTitleAlert employeeAlert" role="alert">
          <div>
            <font-icon color="#03A9F4" name="info-circle" size="25" type="regular" />
            <span class="font-size-12"><b>در صورتی که کارمند هستید، لطفا «گواهی اشتغال به کار » را در قسمت «مدارک آمدی» و «گردش حساب 6 ماهه اینترنت بانک» خود را در قسمت «پرینت گردش حساب» بارگذاری کنید.</b></span><br>
            <span class="font-size-12"><b>* «سوابق بیمه تامین اجتماعی» خود را از وبسایت تامین اجتماعی (eservices.tamin.ir) دریافت نموده و در قسمت سایر مدارک بارگذاری کنید.</b></span><br>
            <span class="font-size-12">* گواهی شغلی می بایست خطاب به "شرکت راهکارهای مالی هوشمند سامان" و شامل نام و مهر شرکت، نام و کدملی کارمند، تاریخ شروع به کار و میزان حقوق باشد.</span><br>
            <span class="font-size-12">* گردش حساب بانکی را از اینترنت بانک دریافت نموده و نیاز به مراجعه به شعبه نمی باشد. مقصود از گردش حساب فایل pdf است که از اینترنت بانک دریافت شده است و شامل واریز،برداشت، مانده حساب و .. به صورت ردیف های پشت هم می باشد. فایلی که تنها شامل واریز و برداشت باشد از طرف کارشناس بانک مورد تایید قرار نخواهد گرفت.</span><br>
            <span class="font-size-12">* سوابق بیمه تامین اجتماعی از قسمت بیمه شدگان > خدمات سابقه > سوابق ریز دستمزد بعد از سال 86، از سایت تامین اجتماعی (eservices.tamin.ir) قابل دریافت است.</span><br>
          </div>
        </div>
        <div v-else-if="occupationType == 'employer/freelancer' || occupationType == 'employer'" class="alert alert-info border-0 d-flex align-items-center justify-content-between p-2 jobTitleAlert employerAlert" role="alert">
          <div>
            <font-icon color="#03A9F4" name="info-circle" size="25" type="regular" />
            <span class="font-size-12"><b>در صورتی که شغل آزاد دارید، لطفا «پروانه کسب» را در قسمت «مدارک آمدی» و «گردش حساب 6 ماهه اینترنت بانک» خود را در قسمت «پرینت گردش حساب» بارگذاری کنید.</b></span><br>
            <span class="font-size-12">* در صورتی که به تشخیص کارشناس بانک (گردش حساب بانکی با پروانه کسب) منطبق نباشد یا پروانه کسب برای آدرس خارج از تهران باشد نیاز است در فیلد «سایر مدارک»، «اجاره نامه یا سند محل کسب» که آدرس محل کسب در آن مشخص باشد، بارگذاری شود.</span><br>
            <span class="font-size-12">* گردش حساب بانکی را از اینترنت بانک دریافت نموده و نیاز به مراجعه به شعبه نمی باشد. مقصود از گردش حساب فایل pdf است که از اینترنت بانک دریافت شده است و شامل واریز،برداشت، مانده حساب و .. به صورت ردیف های پشت هم می باشد. فایلی که تنها شامل واریز و برداشت باشد از طرف کارشناس بانک مورد تایید قرار نخواهد گرفت.</span>
          </div>
        </div>
        <div class="col-sm-12 my-2" style="padding: 0;">
          <div class="card border-primary">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">مدارک مورد نیاز</h5>
            </div>
            <div class="card-body">
              <div class="row">


                <div class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-12">
                      <div class="card bg-light shadow-sm border-0" :class="{'border-danger': errors.income_account_print && !images['income_account_print'], 'opacity-50': isCardDisabled('income_account_print')}" @click="!isCardDisabled('income_account_print') && openModal('income_account_print')" :style="isCardDisabled('income_account_print') ? 'pointer-events: none;' : ''">
                        <div class="card-body d-flex flex-column rounded py-2">
                          <div class="d-flex align-items-center justify-content-between">
                            <span><font-icon color="#03A9F4" name="info-circle" size="20" type="regular" @mouseover="showSalarySlipAlert = true" @mouseleave="showSalarySlipAlert = false"/>مدارک درآمدی <span class="text-right" style="color: red;">*</span></span>
                            <div>
                              <span style="cursor: pointer;" v-if="!images['income_account_print']">
                                <span class="font-size-12">ارسال تصویر</span>
                                <font-icon class="align-top me-1" color="#837AD6" name="plus-circle" size="20" type="regular"/>
                              </span>
                              <span style="cursor: pointer;" v-else>
                                <span class="font-size-12">ویرایش</span>
                                <font-icon class="align-top me-1" color="#837AD6" name="edit" size="20" type="regular"/>
                              </span>
                            </div>
                          </div>
                          <div v-if="images['income_account_print']" class="d-flex align-items-center mt-2" :class="{'text-success': !isFieldInCorrection('income_account_print'), 'text-danger': isFieldInCorrection('income_account_print')}">
                            <font-icon name="times-circle" :color="isFieldInCorrection('income_account_print') ? '#dc3545' : '#28a745'" size="25" type="regular"/>
                            <span class="ms-2 font-size-12">{{ isFieldInCorrection('income_account_print') ? 'فایل نیاز به ویرایش دارد' : 'فایل با موفقیت بارگذاری شد' }}</span>
                          </div>
                        </div>
                        <div v-if="errors.income_account_print && !images['income_account_print']" class="text-danger small px-3 pb-2">این فیلد الزامی است</div>
                      </div>
                      <div v-if="showSalarySlipAlert" class="alert alert-info border-0 p-2" style="position: absolute; z-index: 999;" role="alert">
                        <span class="px-3 font-size-10"> آخرین فیش حقوقی یا جوازکسب یا گواهی اشتغال به کار.</span>
                      </div>
                    </div>
                  </div>
                </div>
               
                <div v-if="incomeDocReq" class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-12">
                      <div class="card bg-light shadow-sm border-0" :class="{'border-danger': errors.income_cheque && !images['income_cheque'], 'opacity-50': isCardDisabled('income_cheque')}" @click="!isCardDisabled('income_cheque') && openModal('income_cheque')" :style="isCardDisabled('income_cheque') ? 'pointer-events: none;' : ''">
                        <div class="card-body d-flex flex-column rounded py-2">
                          <div class="d-flex align-items-center justify-content-between">
                            <span><font-icon color="#03A9F4" name="info-circle" size="20" type="regular" @mouseover="showIncomeDocAlert = true" @mouseleave="showIncomeDocAlert = false"/>پرینت گردش حساب <span class="text-right" style="color: red;">*</span></span>
                            <div>
                              <span style="cursor: pointer;" v-if="!images['income_cheque']">
                                <span class="font-size-12">ارسال تصویر</span>
                                <font-icon class="align-top me-1" color="#837AD6" name="plus-circle" size="20" type="regular"/>
                              </span>
                              <span style="cursor: pointer;" v-else>
                                <span class="font-size-12">ویرایش</span>
                                <font-icon class="align-top me-1" color="#837AD6" name="edit" size="20" type="regular"/>
                              </span>
                            </div>
                          </div>
                          <div v-if="images['income_cheque']" class="d-flex align-items-center mt-2" :class="{'text-success': !isFieldInCorrection('income_cheque'), 'text-danger': isFieldInCorrection('income_cheque')}">
                            <font-icon name="check-circle" :color="isFieldInCorrection('income_cheque') ? '#dc3545' : '#28a745'" size="25" type="regular"/>
                            <span class="ms-2 font-size-12">{{ isFieldInCorrection('income_cheque') ? 'فایل نیاز به ویرایش دارد' : 'فایل با موفقیت بارگذاری شد' }}</span>
                          </div>
                        </div>
                        <div v-if="errors.income_cheque && !images['income_cheque']" class="text-danger small px-3 pb-2">این فیلد الزامی است</div>
                      </div>
                      <div v-if="showIncomeDocAlert" class="alert alert-info border-0 p-2" style="position: absolute; z-index: 999;" role="alert">
                        <span class="px-3 font-size-10">صورت حساب اینترنت بانک 3 ماه آخر حساب (واریز و برداشت).</span>
                      </div>
                    </div>
                  </div>
                </div>

                 <!-- کارت ملی (فقط ذخیره محلی) -->
                 <div class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-12">
                      <div class="card bg-light shadow-sm border-0" :class="{'border-danger': errors.national_id_card && !images['national_id_card'], 'opacity-50': isCardDisabled('national_id_card')}" @click="!isCardDisabled('national_id_card') && openModal('national_id_card')" :style="isCardDisabled('national_id_card') ? 'pointer-events: none;' : ''">
                        <div class="card-body d-flex flex-column rounded py-2">
                          <div class="d-flex align-items-center justify-content-between">
                            <span>تصویر کارت ملی <span class="text-right" style="color: red;">*</span></span>
                            <div>
                              <span style="cursor: pointer;" v-if="!images['national_id_card']">
                                <span class="font-size-12">ارسال تصویر</span>
                                <font-icon class="align-top me-1" color="#837AD6" name="plus-circle" size="20" type="regular"/>
                              </span>
                              <span style="cursor: pointer;" v-else>
                                <span class="font-size-12">ویرایش</span>
                                <font-icon class="align-top me-1" color="#837AD6" name="edit" size="20" type="regular"/>
                              </span>
                            </div>
                          </div>
                          <div v-if="images['national_id_card']" class="d-flex align-items-center mt-2 text-success">
                            <font-icon name="check-circle" color="#28a745" size="25" type="regular"/>
                            <span class="ms-2 font-size-12">فایل با موفقیت بارگذاری شد</span>
                          </div>
                        </div>
                        <div v-if="errors.national_id_card && !images['national_id_card']" class="text-danger small px-3 pb-2">این فیلد الزامی است</div>
                      </div>
                    </div>
                  </div>
                </div>
              


                <div class="col-sm-12 my-2">
                  <div class="row">
                    <div class="col-sm-12">
                      <div class="card bg-light shadow-sm border-0" :class="{'border-danger': errors.occupation_proof && !images['occupation_proof'], 'opacity-50': isCardDisabled('occupation_proof')}" @click="!isCardDisabled('occupation_proof') && openModal('occupation_proof')" :style="isCardDisabled('occupation_proof') ? 'pointer-events: none;' : ''">
                        <div class="card-body d-flex flex-column rounded py-2">
                          <div class="d-flex align-items-center justify-content-between">
                            <span>سایر مدارک <span v-if="occupationType === 'employee' || occupationType === 'retired'" class="text-right" style="color: red;">*</span><span v-else>(اختیاری)</span></span>
                            <div>
                              <span style="cursor: pointer;" v-if="!images['occupation_proof']">
                                <span class="font-size-12">ارسال تصویر</span>
                                <font-icon class="align-top me-1" color="#837AD6" name="plus-circle" size="20" type="regular"/>
                              </span>
                              <span style="cursor: pointer;" v-else>
                                <span class="font-size-12">ویرایش</span>
                                <font-icon class="align-top me-1" color="#837AD6" name="edit" size="20" type="regular"/>
                              </span>
                            </div>
                          </div>
                          <div v-if="images['occupation_proof']" class="d-flex align-items-center mt-2" :class="{'text-success': !isFieldInCorrection('occupation_proof'), 'text-danger': isFieldInCorrection('occupation_proof')}">
                            <font-icon name="check-circle" :color="isFieldInCorrection('occupation_proof') ? '#dc3545' : '#28a745'" size="25" type="regular"/>
                            <span class="ms-2 font-size-12">{{ isFieldInCorrection('occupation_proof') ? 'فایل نیاز به ویرایش دارد' : 'فایل با موفقیت بارگذاری شد' }}</span>
                          </div>
                        </div>
                        <div v-if="errors.occupation_proof && !images['occupation_proof']" class="text-danger small px-3 pb-2">این فیلد الزامی است</div>
                      </div>
                    </div>
                  </div>
                </div>

               
               
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-sm-7">
      <div class="row">
        

          <div class="col-sm-12 my-2">
           
           <div v-if="showWaitingMessage" class="alert alert-success mt-2" role="alert">
             اطلاعات شما دریافت شد و بعد از بررسی مدارک به مرحله بعد هدایت خواهید شد
           </div>
          <div class="card border-primary">
            <div class="card-header py-3 d-flex align-items-center justify-content-between">
              <h5 class="fw-bold">اطلاعات تکمیلی</h5>
            </div>
            <div class="card-body">
              <div class="row">
                 <!-- اطلاعات شغلی -->
                 <div class="col-sm-12 mb-3">
                  <h6 class="fw-bold mb-3">اطلاعات شغلی</h6>
                  <div class="row">
                    <div class="col-sm-6 mb-3">
                      <label class="form-label">نوع شغل <span class="text-danger">*</span></label>
                      <select class="form-select" v-model="occupationType" :class="{'is-invalid': errors.occupation.type || isFieldInCorrection('occupation_type')}" :disabled="isFieldDisabled('occupation_type')">
                        <option value="employee">کارمند</option>
                        <option value="employer/freelancer">آزاد</option>
                        <option value="retired">بازنشسته</option>
                      </select>
                      <div v-if="errors.occupation.type" class="invalid-feedback">این فیلد الزامی است</div>
                    </div>
                    <div class="col-sm-6 mb-3">
                      <label class="form-label">عنوان شغلی <span class="text-danger">*</span></label>
                      <input type="text" class="form-control" v-model="occupationTitle" :class="{'is-invalid': errors.occupation.title || isFieldInCorrection('occupation_title')}" :disabled="isFieldDisabled('occupation_title')" required>
                      <div v-if="errors.occupation.title" class="invalid-feedback">این فیلد الزامی است</div>
                    </div>
                  
                  </div>
                </div>

                <!-- اطلاعات آدرس -->
                <div class="col-sm-12 mb-3">
                  <h6 class="fw-bold mb-3">اطلاعات آدرس</h6>
                  <div class="row">
                  <div class="col-sm-4 mb-3">
                  <label class="form-label">استان <span class="text-danger">*</span></label>
                  <form-dropdown
                    size="sm"
                    v-model="residenceAddress.province"
                    :items="provincesList"
                    label="استان"
                    :class="{'is-invalid': errors.address.province || isFieldInCorrection('residence_address.province')}"
                    :disabled="isFieldDisabled('residence_address.province')"
                    @update:modelValue="onProvinceChange"
                  />
                  <div v-if="errors.address.province" class="invalid-feedback">این فیلد الزامی است</div>
                </div>
                <div class="col-sm-4 mb-3">
                  <label class="form-label">شهر <span class="text-danger">*</span></label>
                  <form-dropdown
                    size="sm"
                    v-model="residenceAddress.city"
                    :items="citiesList"
                    label="شهر"
                    :class="{'is-invalid': errors.address.city || isFieldInCorrection('residence_address.city')}"
                    :disabled="!residenceAddress.province || isFieldDisabled('residence_address.city')"
                  />
                  <div v-if="errors.address.city" class="invalid-feedback">این فیلد الزامی است</div>
                </div>
                <div class="col-sm-4 mb-3">
                      <label class="form-label">نوع سکونت <span class="text-danger">*</span></label>
                      <select class="form-select" v-model="residencyType" :class="{'is-invalid': errors.residency.type || isFieldInCorrection('residency_type')}" :disabled="isFieldDisabled('residency_type')" required>
                        <option value="rental">استیجاری</option>
                        <option value="ownership">ملکی</option>
                      </select>
                      <div v-if="errors.residency.type" class="invalid-feedback">این فیلد الزامی است</div>
                    </div>
                    <div class="col-sm-12 mb-3">
                      <label class="form-label">آدرس کامل <span class="text-danger">*</span></label>
                      <textarea class="form-control" v-model="residenceAddress.address" rows="3" :class="{'is-invalid': errors.address.address || isFieldInCorrection('residence_address.address')}" :disabled="isFieldDisabled('residence_address.address')" required></textarea>
                      <div v-if="errors.address.address" class="invalid-feedback">این فیلد الزامی است</div>
                    </div>
                    <div class="col-sm-6 mb-3">
                      <label class="form-label">کد پستی <span class="text-danger">*</span></label>
                      <input type="text" class="form-control" placeholder="1874812345" maxlength="10" v-model="residenceAddress.postal_code" @input="onPostalCodeInput" :class="{'is-invalid': errors.address.postal_code || isFieldInCorrection('residence_address.postal_code')}" :disabled="isFieldDisabled('residence_address.postal_code')" required>
                      <div v-if="errors.address.postal_code" class="invalid-feedback">این فیلد الزامی است</div>
                    </div>
                    
                    <div class="col-sm-6 mb-3">
                      <label class="form-label">شماره تلفن ثابت با پیش شماره<span class="text-danger">*</span></label>
                      <input type="text" class="form-control" placeholder="021-12345678" maxlength="12" v-model="homePhoneNumber" @input="formatHomePhoneNumber" :class="{'is-invalid': errors.residency.phone || isFieldInCorrection('home_phone')}" :disabled="isFieldDisabled('home_phone')" required>
                      <div v-if="errors.residency.phone" class="invalid-feedback">این فیلد الزامی است</div>
                    </div>
                  </div>
                </div>

                <!-- بخش اطلاعات معرف‌ها حذف شد -->

               
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-12 my-2">
          <button @click="handleSubmit()" class="btn btn-primary btn-lg py-2 d-block w-100 font-size-14" :disabled="isSubmitting || !isFormValid || isFormDisabled">
            <span v-if="isSubmitting">
              <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              در حال ارسال...
            </span>
            <span v-else>ارسال</span>
          </button>
          <div v-if="submitError" class="alert alert-danger mt-2" role="alert">
            {{ submitError }}
          </div>
          <div v-if="submitSuccess" class="alert alert-success mt-2" role="alert">
             {{ submitSuccess }}
           </div>
        </div>
      </div>
    </div>
   
  </div>
  <file-uploader
      :showModal="showModal"
      :closeModal="closeModal"
      :uploadData="uploadModalData"
      @filePath="uploadDone"
  />
</template>

<script setup>
import fileUploader from "~/pages/account/request/create/includes/modal/fileUpload.vue";
import { useProvincesStore } from "~/stores/provinces";
import { useCitiesStore } from "~/stores/cities";
import { onMounted } from 'vue';

defineProps({
  data: Object,
  meta: Object,
});
const showIncomeDocAlert = ref(false);
const showSalarySlipAlert = ref(false);
const emit = defineEmits(['changeStep']);
const changeStep = (step) => {
  if (step === 5) {
    if (!validateAllFields()) {
      return;
    }
  }
  emit('changeStep', step);
}

const errors = reactive({
  income_account_print: false,
  income_cheque: false,
  national_id_card: false,
  occupation_proof: false,
  address: {
    province: false,
    city: false,
    address: false,
    postal_code: false
  },
  residency: {
    type: false,
    phone: false
  },
  occupation: {
    type: false,
    title: false
  },
  referrals: []
});

const resetErrors = () => {
  errors.income_account_print = false;
  errors.income_cheque = false;
  errors.national_id_card = false;
  errors.occupation_proof = false;
  
  // Reset address errors
  errors.address.province = false;
  errors.address.city = false;
  errors.address.address = false;
  errors.address.postal_code = false;
  
  // Reset residency errors
  errors.residency.type = false;
  errors.residency.phone = false;
  
  // Reset occupation errors
  errors.occupation.type = false;
  errors.occupation.title = false;
  
  // بخش معرف‌ها حذف شد
};

const validateAllFields = () => {
  let isValid = true;
  
  // Reset all errors
  resetErrors();

  // Check required file uploads
  if (!images['income_account_print']) {
    errors.income_account_print = true;
    isValid = false;
  }
  if (incomeDocReq.value && !images['income_cheque']) {
    errors.income_cheque = true;
    isValid = false;
  }
  if (!images['national_id_card']) {
    errors.national_id_card = true;
    isValid = false;
  }
  
  // Check occupation_proof for employee and retired
  if ((occupationType.value === 'employee' || occupationType.value === 'retired') && !images['occupation_proof']) {
    errors.occupation_proof = true;
    isValid = false;
  }

  // Check address information
  if (!residenceAddress.province) {
    errors.address.province = true;
    isValid = false;
  }
  if (!residenceAddress.city) {
    errors.address.city = true;
    isValid = false;
  }
  if (!residenceAddress.address) {
    errors.address.address = true;
    isValid = false;
  }
  if (!residenceAddress.postal_code) {
    errors.address.postal_code = true;
    isValid = false;
  }

  // Check residency information
  if (!residencyType.value) {
    errors.residency.type = true;
    isValid = false;
  }
  if (!homePhoneNumber.value) {
    errors.residency.phone = true;
    isValid = false;
  }

  // Check occupation information
  if (!occupationType.value) {
    errors.occupation.type = true;
    isValid = false;
  }
  if (!occupationTitle.value) {
    errors.occupation.title = true;
    isValid = false;
  }

  // Check referral information
  referralFamily.value.forEach((referral, index) => {
    if (!referral.first_name) {
      errors.referrals[index].first_name = true;
      isValid = false;
    }
    if (!referral.last_name) {
      errors.referrals[index].last_name = true;
      isValid = false;
    }
    if (!referral.phone) {
      errors.referrals[index].phone = true;
      isValid = false;
    }
    if (!referral.national_code) {
      errors.referrals[index].national_code = true;
      isValid = false;
    }
    if (!referral.relation_type) {
      errors.referrals[index].relation_type = true;
      isValid = false;
    }
  });

  return isValid;
}

const config = useRuntimeConfig();
const auth = useAuthStore();
const route = useRoute();

// Initialize stores
const provincesStore = new useProvincesStore();
const citiesStore = new useCitiesStore();

// Computed properties for provinces and cities
const provincesList = computed(() => provincesStore.getProvinces);
const citiesList = computed(() => {
  if (residenceAddress.province) {
    return citiesStore.getCitiesByProvince(residenceAddress.province);
  }
  return [];
});

// Computed property to check if form is valid for submission
const isFormValid = computed(() => {
  // Check basic required fields
  const basicFieldsValid = images['income_account_print'] && 
                          images['national_id_card'] &&
                          residenceAddress.province &&
                          residenceAddress.city &&
                          residenceAddress.address &&
                          residenceAddress.postal_code &&
                          residencyType.value &&
                          homePhoneNumber.value &&
                          occupationType.value &&
                          occupationTitle.value;
  
  // Check income_cheque if required
  const incomeChequeValid = !incomeDocReq.value || images['income_cheque'];
  
  // Check occupation_proof for employee and retired
  const occupationProofValid = (occupationType.value !== 'employee' && occupationType.value !== 'retired') || images['occupation_proof'];
  
  return basicFieldsValid && incomeChequeValid && occupationProofValid;
});

// Function to handle province change
const onProvinceChange = (province) => {
  residenceAddress.province = province;
  residenceAddress.city = ''; // Reset city when province changes
};

// Add balonRequestData for need_correction handling
const balonRequestData = ref(null);
const occupationType = ref('employee');

// Fetch balon request data
const fetchBalonRequestData = async () => {
  try {
    const response = await $fetch('/balon/getRequestStatus', {
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`,
      },
    });
    balonRequestData.value = response;
  } catch (error) {
    console.error('Error fetching balon request data:', error);
  }
};

// Function to populate form data from balonRequestData
const populateFormFromRequestData = () => {
  if (balonRequestData.value && balonRequestData.value.data) {
    const requestData = balonRequestData.value.data;
    const needCorrection = requestData.need_correction || [];
    // Populate occupation type for job title alerts
    if (requestData.occupation_type !== undefined && requestData.occupation_type !== null) {
      occupationType.value = requestData.occupation_type;
    }
    
    // Populate address fields
    if (requestData.province !== undefined && requestData.province !== null && !needCorrection.includes('residence_address.province')) {
      residenceAddress.province = requestData.province;
      // Wait for next tick to ensure cities are loaded
      nextTick(() => {
        if (requestData.city !== undefined && requestData.city !== null && !needCorrection.includes('residence_address.city')) {
          residenceAddress.city = requestData.city;
        }
      });
    } else if (requestData.city !== undefined && requestData.city !== null && !needCorrection.includes('residence_address.city')) {
      residenceAddress.city = requestData.city;
    }
    
    if (requestData.address !== undefined && requestData.address !== null && !needCorrection.includes('residence_address.address')) {
      residenceAddress.address = requestData.address;
    }
    
    if (requestData.postal_code !== undefined && requestData.postal_code !== null && !needCorrection.includes('residence_address.postal_code')) {
      residenceAddress.postal_code = requestData.postal_code;
    }
    
    // Populate all fields from the response data, except those in need_correction
    if (requestData.residency_type !== undefined && requestData.residency_type !== null && !needCorrection.includes('residency_type')) {
      residencyType.value = requestData.residency_type;
    }
    
    if (requestData.home_phone !== undefined && requestData.home_phone !== null && !needCorrection.includes('home_phone')) {
      homePhoneNumber.value = requestData.home_phone;
    }
    
    if (requestData.occupation_title !== undefined && requestData.occupation_title !== null && !needCorrection.includes('occupation_title')) {
      occupationTitle.value = requestData.occupation_title;
    }
    
    // بخش معرف‌ها حذف شد
  }
};

// Computed properties for need_correction handling
const hasCorrectionFields = computed(() => {
  return !!(
    balonRequestData.value &&
    balonRequestData.value.data &&
    Array.isArray(balonRequestData.value.data.need_correction) &&
    balonRequestData.value.data.need_correction.length > 0
  );
});

const correctionFields = computed(() => {
  if (balonRequestData.value && balonRequestData.value.data && balonRequestData.value.data.need_correction) {
    // Filter out loan_due and amount from need_correction for step 4
    // Only show step 4 related fields
    const step4Fields = [
      'residence_address.province', 'residence_address.city', 'residence_address.address', 'residence_address.postal_code',
      'residency_type', 'home_phone', 'occupation_type', 'occupation_title',
      'income_account_print', 'income_cheque', 'occupation_proof'
    ];
    
    return balonRequestData.value.data.need_correction.filter(field => 
      field !== 'loan_due' && field !== 'amount' && step4Fields.includes(field)
    );
  }
  return [];
});

// Function to check if a field is in need_correction
const isFieldInCorrection = (fieldName) => {
  return correctionFields.value.includes(fieldName);
};

// Function to get correction message for each field
const getCorrectionMessage = (fieldName) => {
  const messages = {
    'residence_address.province': 'استان نیاز به ویرایش دارد',
    'residence_address.city': 'شهر نیاز به ویرایش دارد',
    'residence_address.address': 'آدرس کامل نیاز به ویرایش دارد',
    'residence_address.postal_code': 'کد پستی نیاز به ویرایش دارد',
    'residency_type': 'نوع سکونت نیاز به ویرایش دارد',
    'home_phone': 'شماره تلفن ثابت نیاز به ویرایش دارد',
    'occupation_type': 'نوع شغل نیاز به ویرایش دارد',
    'occupation_title': 'عنوان شغلی نیاز به ویرایش دارد',
    'income_account_print': 'مدارک درآمدی نیاز به ویرایش دارد',
    'income_cheque': 'پرینت گردش حساب نیاز به ویرایش دارد',
    'occupation_proof': 'سایر مدارک نیاز به بارگذاری دارد',
  };
  
  return messages[fieldName] || `${fieldName} نیاز به ویرایش دارد`;
};

const getUserFiles = async () => {
  try {
    const response = await useFetch("/balon/userFiles", {
      method: "GET",
      baseURL: config.public.apiBaseUrl,
      headers: {
        'Authorization': `Bearer ${auth.getToken()}`,
      }
    });

    if (response.data.value && response.data.value.files) {
      response.data.value.files.forEach(file => {
        images[file.type] = file.file;
      });
    }
  } catch (error) {
    console.error('Error fetching user files:', error);
  }
};

// Function to populate file data from balonRequestData
const populateFileDataFromRequestData = () => {
  if (balonRequestData.value && balonRequestData.value.data) {
    const requestData = balonRequestData.value.data;
    const needCorrection = requestData.need_correction || [];
    
    // Populate file fields from the response, except those in need_correction
    if (requestData.income_account_print !== undefined && requestData.income_account_print !== null && !needCorrection.includes('income_account_print')) {
      images['income_account_print'] = requestData.income_account_print;
    }
    
    if (requestData.income_cheque !== undefined && requestData.income_cheque !== null && !needCorrection.includes('income_cheque')) {
      images['income_cheque'] = requestData.income_cheque;
    }
    
    if (requestData.occupation_proof !== undefined && requestData.occupation_proof !== null && !needCorrection.includes('occupation_proof')) {
      images['occupation_proof'] = requestData.occupation_proof;
    }
  }
};

const incomeDocReq = ref(true);
const sum = ref();
const checkDate = ref();


const check = ref(1);
const changeCheck = (number) => {
  check.value = number;
}

const uploadModalData = ref('');
const showModal = ref(false);
const openModal = (data) => {
  showModal.value = true;
  uploadModalData.value = data;
}

const closeModal = () => {
  showModal.value = false;
}

const images = reactive([]);
const uploadDone = (data) => {
  const fieldName = uploadModalData.value;
  
  // For other files, use the existing logic
  images[fieldName] = data;

  // If this field was previously marked for correction, remove it so the UI shows success
  if (
    balonRequestData.value &&
    balonRequestData.value.data &&
    Array.isArray(balonRequestData.value.data.need_correction)
  ) {
    const idx = balonRequestData.value.data.need_correction.indexOf(fieldName);
    if (idx !== -1) {
      balonRequestData.value.data.need_correction.splice(idx, 1);
    }
  }

  closeModal();
}



const submitBtn = ref(false);
const serial = ref('');
const iconStatus = computed(() => {
  if (serial.value.length === 0){
    return {name: 'pen', color: 'gray'};
  } else if (serial.value.value.length === 16){
    return {name: 'check-circle', color: '#28A745'};
  } else {
    return { name: 'times-circle', color: '#DC3545' };
  }
});
const checkSerial = (event) => {
  const value = event.target.value.replace(/\D/g, '');
  if (value.length === 16) {
    submitBtn.value = (incomeDocReq.value === false)
        ? (images['checkBack'] && images['checkFront'])
        : (images['checkBack'] && images['checkFront'] && images['incomeDoc']);

  }
  if (value.length <= 16) { // Ensure the value does not exceed 16 characters
    serial.value = value;
  } else {
    serial.value = value.substring(0, 16);
  }

}

// اطلاعات آدرس
const residenceAddress = reactive({
  province: '',
  city: '',
  address: '',
  postal_code: ''
});
const residencyType = ref('rental');
const homePhoneNumber = ref('');

// اطلاعات شغلی
const occupationTitle = ref('');
const incomeAmount = ref(null);

// بخش معرف‌ها حذف شد
const referralFamily = ref([]);

const addReferral = () => {};

// بررسی تکمیل فرم
const validateForm = () => {
  const addressValid = residenceAddress.province && residenceAddress.city && 
                      residenceAddress.address && residenceAddress.postal_code;
  const residencyValid = residencyType.value && homePhoneNumber.value;
  const occupationValid = occupationTitle.value && incomeAmount.value;
  
  return addressValid && residencyValid && occupationValid;
};

// به‌روزرسانی وضعیت دکمه ارسال
watch([residenceAddress, residencyType, homePhoneNumber, 
       occupationTitle, incomeAmount], () => {
  submitBtn.value = validateForm();
}, { deep: true });

const isSubmitting = ref(false);
const submitError = ref('');
const submitSuccess = ref('');

// Check if form should be disabled due to bayand_confirm being "waiting"
const isFormDisabled = computed(() => {
  const result = submitSuccess.value || 
         (balonRequestData.value?.data?.bayand_confirm === 'waiting');
  
  return result;
});

// Check if waiting message should be shown
const showWaitingMessage = computed(() => {
  const result = balonRequestData.value?.data?.bayand_confirm === 'waiting';
  
  return result;
});

// Reason text: show bayand_reason if rejected, else reason
const reasonText = computed(() => {
  const data = balonRequestData.value?.data || {};
  if (data.bayand_confirm === 'rejected' && data.bayand_reason) {
    return data.bayand_reason;
  }
  return data.reason || '';
});

// When rejected: enable only fields listed in need_correction; when waiting: disable all
const isRejected = computed(() => balonRequestData.value?.data?.bayand_confirm === 'rejected');

const isFieldDisabled = (fieldName) => {
  // Completely disabled in waiting or after success
  if (isFormDisabled.value) return true;
  // In rejected mode, only allow fields that need correction
  if (isRejected.value) return !isFieldInCorrection(fieldName);
  // Otherwise everything is editable
  return false;
};

const isCardDisabled = (fileFieldName) => {
  return isFieldDisabled(fileFieldName);
};

const handleSubmit = async () => {
  
  try {
    isSubmitting.value = true;
    submitError.value = '';
    submitSuccess.value = '';
    if (!validateAllFields()) {
      return;
    }

    // Determine which endpoint to use based on request status
    let endpoint;
    if (balonRequestData.value?.data?.bayand_confirm === 'rejected') {
      endpoint = "/balon/bayandUpdateLoan";
    } else if (balonRequestData.value?.data?.status === 'need_to_correct_fields') {
      endpoint = "/balon/updateLoan";
    } else {
      endpoint = "/balon/createLoan";
    }

    const response = await useFetch(endpoint, {
      method: "POST",
      body: {
        province: residenceAddress.province,
        city: residenceAddress.city,
        address: residenceAddress.address,
        postal_code: residenceAddress.postal_code,
        residency_type: residencyType.value,
        home_phone: homePhoneNumber.value,
        occupation_type: occupationType.value,
        occupation_title: occupationTitle.value,
        // بخش معرف‌ها ارسال نمی‌شود
      },
      baseURL: config.public.apiBaseUrl,
      headers: {
        'Authorization': `Bearer ${auth.getToken()}`,
      }
    });    

    const responseData = response.data.value;        
    
    if (responseData.status === 'error' || responseData.status === 404) {
      submitError.value = responseData.message || 'خطا در ارسال اطلاعات';
      return;
    } 
    
    
    // If successful, show success message
    submitSuccess.value = 'اطلاعات شما دریافت شد و بعد از بررسی مدارک به مرحله بعد هدایت خواهید شد';

  } catch (error) {
    submitError.value = 'خطا در ارتباط با سرور. لطفا دوباره تلاش کنید';
    console.error('Error submitting form:', error);
  } finally {
    isSubmitting.value = false;
  }
}



const formatHomePhoneNumber = (event) => {
  let value = event.target.value;
  // تبدیل ارقام فارسی/عربی به انگلیسی و حذف هر کاراکتر غیرعددی به جز خط تیره قالب
  value = toEnglishDigits(value).replace(/[^0-9-]/g, '');
  
  // فقط اعداد را برای اعمال فرمت جدا می‌کنیم
  const digitsOnly = value.replace(/\D/g, '');
  if (digitsOnly.length === 0) {
    homePhoneNumber.value = '';
    return;
  }
  if (digitsOnly.length <= 3) {
    homePhoneNumber.value = digitsOnly;
    return;
  }
  homePhoneNumber.value = digitsOnly.slice(0, 3) + '-' + digitsOnly.slice(3, 11);
};

const isImageFile = (url) => {
  if (!url) return false;
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp'];
  return imageExtensions.some(ext => url.toLowerCase().endsWith(ext));
};

// Watch for changes in balonRequestData and populate form
watch(balonRequestData, (newData) => {
  if (newData && newData.data) {
    populateFormFromRequestData();
    populateFileDataFromRequestData();
  }
}, { immediate: true });

onMounted(async () => {
  await getUserFiles();
  await fetchBalonRequestData();
});

// Helper: تبدیل اعداد فارسی/عربی به انگلیسی
const toEnglishDigits = (input) => {
  if (input === null || input === undefined) return input;
  const persian = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
  const arabic =  ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  return input.toString().replace(/[۰-۹٠-٩]/g, (d) => {
    const pIndex = persian.indexOf(d);
    if (pIndex > -1) return String(pIndex);
    const aIndex = arabic.indexOf(d);
    if (aIndex > -1) return String(aIndex);
    return d;
  });
};

// ورودی: کد پستی
const onPostalCodeInput = (event) => {
  const value = toEnglishDigits(event.target.value).replace(/\D/g, '').slice(0, 10);
  residenceAddress.postal_code = value;
};

// ورودی: موبایل معرف‌ها
const onReferralPhoneInput = (index, event) => {
  const value = toEnglishDigits(event.target.value).replace(/\D/g, '').slice(0, 11);
  referralFamily.value[index].phone = value;
};

// ورودی: کدملی معرف‌ها
const onReferralNationalCodeInput = (index, event) => {
  const value = toEnglishDigits(event.target.value).replace(/\D/g, '').slice(0, 10);
  referralFamily.value[index].national_code = value;
};

</script>

<style scoped>

</style>