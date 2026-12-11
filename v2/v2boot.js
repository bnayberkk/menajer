/* v2: kendi kaydını kullanır; ilk açılışta v1 kariyeri varsa kopyalanır (v1 kaydı değişmez) */
(function(){try{if(!localStorage.getItem('menajer_save_v2')){var o=localStorage.getItem('menajer_save_v1');if(o){localStorage.setItem('menajer_save_v2',o);localStorage.setItem('menajer_v2_imported','1');}}}catch(e){}})();
