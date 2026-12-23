package dev.credora;

import java.util.List;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.rendering.PDFRenderer;
import org.apache.pdfbox.pdmodel.interactive.annotation.PDAnnotationLink;
import org.apache.pdfbox.pdmodel.interactive.action.PDActionURI;
import org.apache.pdfbox.text.PDFTextStripper;
import com.google.zxing.*;
import com.google.zxing.common.HybridBinarizer;
import com.google.zxing.qrcode.QRCodeReader;

class CertificatePdfTest {
    @Test void printedCodeAndClickableLinkUseTheSameRecord() throws Exception {
        String id="CR-11223344-5566-7788-9900-AABBCCDDEEFF";
        String url="https://credora.example/verify.html#"+id+"."+"a".repeat(43);
        var s=new Passports.Snapshot(id,"Test Learner","2026-12-21",
            List.of(new Passports.Skill("SQL",40,45,1)));
        try(var doc=Loader.loadPDF(CertificatePdf.render(s,url))){
            assertEquals(1,doc.getNumberOfPages());
            var text=new PDFTextStripper().getText(doc);
            for(String value:List.of("VERIFICATION CODE","Test Learner","SQL","88.9%","3 of 3","Advanced","21 December 2026",id))
                assertTrue(text.replaceAll("\\s","").contains(value.replace(" ","")),value);
            var link=(PDAnnotationLink)doc.getPage(0).getAnnotations().get(0);
            assertEquals(url,((PDActionURI)link.getAction()).getURI());
            var image=new PDFRenderer(doc).renderImage(0,3);
            var pixels=image.getRGB(693*3,(595-48-88)*3,264,264,null,0,264);
            var bitmap=new BinaryBitmap(new HybridBinarizer(new RGBLuminanceSource(264,264,pixels)));
            assertEquals(url,new QRCodeReader().decode(bitmap).getText());
        }
    }
}
